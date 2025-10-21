const Announcement = require('./model');
const User = require('../user/model');

const createAnnouncement = async (req, res) => {
  try {
    const { title, content, targetAudience, publisher } = req.body;
    
    const announcement = await Announcement.create({
      title,
      content,
      publisher,
      targetAudience
    });

    await announcement.populate('publisher', 'name email');

    res.status(201).json({
      status: 'success',
      message: 'Announcement created successfully',
      data: { announcement }
    });

  } catch (error) {
    res.status(500).json({ 
      status: 'error', 
      message: 'Error creating announcement' 
    });
  }
};

const getAllAnnouncements = async (req, res) => {
  try {
    const { targetAudience } = req.query;
    
    const filter = {};
    if (targetAudience) filter.targetAudience = targetAudience;

    const announcements = await Announcement.find(filter)
      .populate('publisher', 'name email')
      .sort({ createdAt: -1 });

    res.status(200).json({
      status: 'success',
      data: { announcements }
    });

  } catch (error) {
    res.status(500).json({ 
      status: 'error', 
      message: 'Error fetching announcements' 
    });
  }
};

const getAnnouncementById = async (req, res) => {
  try {
    const announcement = await Announcement.findById(req.params.id)
      .populate('publisher', 'name email');

    if (!announcement) {
      return res.status(404).json({ 
        status: 'error', 
        message: 'Announcement not found' 
      });
    }

    res.status(200).json({
      status: 'success',
      data: { announcement }
    });

  } catch (error) {
    res.status(500).json({ 
      status: 'error', 
      message: 'Error fetching announcement' 
    });
  }
};

const updateAnnouncement = async (req, res) => {
  try {
    const announcement = await Announcement.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('publisher', 'name email');

    if (!announcement) {
      return res.status(404).json({ 
        status: 'error', 
        message: 'Announcement not found' 
      });
    }

    res.status(200).json({
      status: 'success',
      message: 'Announcement updated successfully',
      data: { announcement }
    });

  } catch (error) {
    res.status(500).json({ 
      status: 'error', 
      message: 'Error updating announcement' 
    });
  }
};

const deleteAnnouncement = async (req, res) => {
  try {
    const announcement = await Announcement.findByIdAndDelete(req.params.id);

    if (!announcement) {
      return res.status(404).json({ 
        status: 'error', 
        message: 'Announcement not found' 
      });
    }

    res.status(200).json({
      status: 'success',
      message: 'Announcement deleted successfully'
    });

  } catch (error) {
    res.status(500).json({ 
      status: 'error', 
      message: 'Error deleting announcement' 
    });
  }
};

module.exports = {
  createAnnouncement,
  getAllAnnouncements,
  getAnnouncementById,
  updateAnnouncement,
  deleteAnnouncement
};
