import Note from '../models/Note.js';

const noteQuery = (req) => ({ userId: req.user._id, _id: req.params.id });

export const getNotes = async (req, res) => {
  const { q, category, tag, favorite, pinned, sort = 'latest' } = req.query;
  const query = { userId: req.user._id };

  if (q) query.$or = [
    { title: { $regex: q, $options: 'i' } },
    { content: { $regex: q, $options: 'i' } },
    { tags: { $regex: q, $options: 'i' } }
  ];
  if (category && category !== 'All') query.category = category;
  if (tag) query.tags = { $regex: tag, $options: 'i' };
  if (favorite === 'true') query.isFavorite = true;
  if (pinned === 'true') query.isPinned = true;

  const sortMap = {
    latest: { isPinned: -1, updatedAt: -1 },
    oldest: { isPinned: -1, createdAt: 1 },
    alphabetical: { isPinned: -1, title: 1 }
  };

  const notes = await Note.find(query).sort(sortMap[sort] || sortMap.latest);
  res.json(notes);
};

export const searchNotes = async (req, res) => {
  req.query.q = req.query.q || '';
  return getNotes(req, res);
};

export const getNoteById = async (req, res) => {
  const note = await Note.findOne(noteQuery(req));
  if (!note) return res.status(404).json({ message: 'Note not found' });
  res.json(note);
};

export const createNote = async (req, res) => {
  const note = await Note.create({ ...req.body, userId: req.user._id });
  res.status(201).json(note);
};

export const updateNote = async (req, res) => {
  const note = await Note.findOneAndUpdate(noteQuery(req), req.body, {
    new: true,
    runValidators: true
  });
  if (!note) return res.status(404).json({ message: 'Note not found' });
  res.json(note);
};

export const deleteNote = async (req, res) => {
  const note = await Note.findOneAndDelete(noteQuery(req));
  if (!note) return res.status(404).json({ message: 'Note not found' });
  res.json({ message: 'Note deleted' });
};
