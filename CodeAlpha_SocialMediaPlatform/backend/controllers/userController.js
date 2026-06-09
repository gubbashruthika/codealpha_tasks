const User = require('../models/User');
const Post = require('../models/Post');

// List users / suggestions
const getAllUsers = async (req, res) => {
  try {
    const search = req.query.search || '';
    const currentUserId = req.user.id;
    const users = await User.find({
      _id: { $ne: currentUserId },
      $or: [
        { name: { $regex: search, $options: 'i' } },
        { headline: { $regex: search, $options: 'i' } },
        { company: { $regex: search, $options: 'i' } },
        { skills: { $regex: search, $options: 'i' } },
      ],
    })
      .select('-password')
      .limit(12)
      .sort({ createdAt: -1 });

    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get user profile
const getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.params.id)
      .select('-password')
      .populate('followers', 'name avatar')
      .populate('following', 'name avatar');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update profile
const updateProfile = async (req, res) => {
  try {
    if (req.params.id !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to update this profile' });
    }

    const { bio, avatar, headline, company, location, website, skills, coverColor } = req.body;
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    if (bio !== undefined) user.bio = bio;
    if (avatar !== undefined) user.avatar = avatar;
    if (headline !== undefined) user.headline = headline;
    if (company !== undefined) user.company = company;
    if (location !== undefined) user.location = location;
    if (website !== undefined) user.website = website;
    if (coverColor !== undefined) user.coverColor = coverColor;
    if (skills !== undefined) {
      user.skills = Array.isArray(skills)
        ? skills
        : String(skills).split(',').map(skill => skill.trim()).filter(Boolean);
    }
    await user.save();

    res.json({
      message: 'Profile updated',
      bio: user.bio,
      avatar: user.avatar,
      headline: user.headline,
      company: user.company,
      location: user.location,
      website: user.website,
      skills: user.skills,
      coverColor: user.coverColor,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get posts by user
const getUserPosts = async (req, res) => {
  try {
    const posts = await Post.find({ author: req.params.id })
      .populate('author', 'name avatar headline company')
      .sort({ createdAt: -1 });
    res.json(posts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Follow / Unfollow user
const followUser = async (req, res) => {
  try {
    const userToFollow = await User.findById(req.params.id);
    const currentUser = await User.findById(req.user.id);

    if (!userToFollow) return res.status(404).json({ message: 'User not found' });
    if (req.params.id === req.user.id) {
      return res.status(400).json({ message: 'Cannot follow yourself' });
    }

    const isFollowing = currentUser.following.includes(req.params.id);
    if (isFollowing) {
      currentUser.following = currentUser.following.filter(id => id.toString() !== req.params.id);
      userToFollow.followers = userToFollow.followers.filter(id => id.toString() !== req.user.id);
    } else {
      currentUser.following.push(req.params.id);
      userToFollow.followers.push(req.user.id);
    }

    await currentUser.save();
    await userToFollow.save();
    res.json({ following: !isFollowing });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getAllUsers, getUserProfile, updateProfile, getUserPosts, followUser };
