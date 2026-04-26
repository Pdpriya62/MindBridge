const moodModel = require('../models/moodlog.model');

const getMoods = async (req, res) => {
  try {
    const patientId = await moodModel.getPatientByUserId(req.user.user_id);
    if (!patientId) {
      return res.status(404).json({ success: false, message: 'Patient not found' });
    }

    const moods = await moodModel.getAllMoods(patientId);
    res.json({ success: true, data: moods });
  } catch (err) {
    console.error('Get moods error:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const createMood = async (req, res) => {
  try {
    const { mood_category, intensity, notes, tag_ids } = req.body;
    if (!mood_category || !intensity) {
      return res.status(400).json({ success: false, message: 'Mood category and intensity required' });
    }

    if (intensity < 1 || intensity > 10) {
      return res.status(400).json({ success: false, message: 'Intensity must be 1-10' });
    }

    const patientId = await moodModel.getPatientByUserId(req.user.user_id);
    if (!patientId) {
      return res.status(404).json({ success: false, message: 'Patient not found' });
    }

    const moodId = await moodModel.createMoodLog(patientId, mood_category, intensity, notes);

    if (tag_ids && Array.isArray(tag_ids)) {
      for (const tagId of tag_ids) {
        await moodModel.addTagToMoodLog(moodId, tagId);
      }
    }

    res.status(201).json({ success: true, data: { mood_id: moodId } });
  } catch (err) {
    console.error('Create mood error:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const getMoodTrends = async (req, res) => {
  try {
    const patientId = await moodModel.getPatientByUserId(req.user.user_id);
    if (!patientId) {
      return res.status(404).json({ success: false, message: 'Patient not found' });
    }

    const trends = await moodModel.getMoodTrends(patientId);
    res.json({ success: true, data: trends });
  } catch (err) {
    console.error('Get mood trends error:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const getTags = async (req, res) => {
  try {
    const patientId = await moodModel.getPatientByUserId(req.user.user_id);
    if (!patientId) {
      return res.status(404).json({ success: false, message: 'Patient not found' });
    }

    const tags = await moodModel.getPatientTags(patientId);
    res.json({ success: true, data: tags });
  } catch (err) {
    console.error('Get tags error:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const createTag = async (req, res) => {
  try {
    const { tag_name } = req.body;
    if (!tag_name) {
      return res.status(400).json({ success: false, message: 'Tag name required' });
    }

    const patientId = await moodModel.getPatientByUserId(req.user.user_id);
    if (!patientId) {
      return res.status(404).json({ success: false, message: 'Patient not found' });
    }

    const tagId = await moodModel.createTag(patientId, tag_name);
    res.status(201).json({ success: true, data: { tag_id: tagId } });
  } catch (err) {
    console.error('Create tag error:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

module.exports = { getMoods, createMood, getMoodTrends, getTags, createTag };