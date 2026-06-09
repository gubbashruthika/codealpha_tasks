import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getUserProfile, getUserPosts, followUser, updateProfile } from '../services/api';
import { useAuth } from '../context/AuthContext';
import PostCard from '../components/PostCard';

const emptyForm = {
  headline: '',
  company: '',
  location: '',
  website: '',
  bio: '',
  skills: '',
  coverColor: '#2563eb',
};

const Profile = () => {
  const { id } = useParams();
  const { user, login } = useAuth();
  const [profile, setProfile] = useState(null);
  const [posts, setPosts] = useState([]);
  const [following, setFollowing] = useState(false);
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(emptyForm);

  const isOwner = user?._id === id;

  const loadProfile = async () => {
    setLoading(true);
    try {
      const [{ data: profileData }, { data: postData }] = await Promise.all([
        getUserProfile(id),
        getUserPosts(id),
      ]);
      setProfile(profileData);
      setPosts(postData);
      setFollowing(profileData.followers.some((f) => f._id === user?._id));
      setForm({
        headline: profileData.headline || '',
        company: profileData.company || '',
        location: profileData.location || '',
        website: profileData.website || '',
        bio: profileData.bio || '',
        skills: (profileData.skills || []).join(', '),
        coverColor: profileData.coverColor || '#2563eb',
      });
    } catch {
      alert('Unable to load profile');
    }
    setLoading(false);
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadProfile();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const handleFollow = async () => {
    try {
      const { data } = await followUser(id);
      setFollowing(data.following);
      setProfile((prev) => ({
        ...prev,
        followers: data.following
          ? [...prev.followers, { _id: user._id, name: user.name }]
          : prev.followers.filter((f) => f._id !== user._id),
      }));
    } catch {
      alert('Failed to update follow status');
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...form,
        skills: form.skills.split(',').map((skill) => skill.trim()).filter(Boolean),
      };
      const { data } = await updateProfile(id, payload);
      const updated = { ...profile, ...data, skills: payload.skills };
      setProfile(updated);
      setEditing(false);
      login({ ...user, ...data, skills: payload.skills });
    } catch {
      alert('Failed to save profile');
    }
  };

  if (loading) return <main className="page"><div className="empty">Loading profile...</div></main>;
  if (!profile) return <main className="page"><div className="empty">Profile not found.</div></main>;

  return (
    <main className="page">
      <div className="profile-layout">
        <section className="profile-card">
          <div className="profile-cover" style={{ background: profile.coverColor }} />
          <div className="profile-body">
            <div className="profile-name-row">
              <div className="large-avatar">{profile.name?.[0]?.toUpperCase()}</div>
              <div className="profile-actions">
                {isOwner ? (
                  <button className="primary-button" onClick={() => setEditing(!editing)}>
                    {editing ? 'Cancel' : 'Edit profile'}
                  </button>
                ) : (
                  <button className={following ? 'ghost-button' : 'primary-button'} onClick={handleFollow}>
                    {following ? 'Following' : 'Follow'}
                  </button>
                )}
              </div>
            </div>

            <h1 className="profile-name">{profile.name}</h1>
            <p className="post-meta">{profile.headline || 'Professional member'}</p>
            <p className="muted" style={{ marginTop: 8 }}>
              {[profile.company, profile.location].filter(Boolean).join(' · ') || 'School, college, company, and location not added yet'}
            </p>
            {profile.website && <a href={profile.website} className="post-author" target="_blank" rel="noreferrer">{profile.website}</a>}
            <p style={{ marginTop: 16 }}>{profile.bio || 'This member has not added a summary yet.'}</p>

            <div className="stat-row">
              <div className="stat"><strong>{profile.followers.length}</strong><span className="muted">Followers</span></div>
              <div className="stat"><strong>{profile.following.length}</strong><span className="muted">Following</span></div>
              <div className="stat"><strong>{posts.length}</strong><span className="muted">Posts</span></div>
            </div>

            <div className="skill-list">
              {(profile.skills || []).length === 0 ? (
                <span className="badge">No skills added</span>
              ) : (
                profile.skills.map((skill) => <span key={skill} className="badge teal">{skill}</span>)
              )}
            </div>

            <Link to="/feed" className="ghost-button" style={{ display: 'inline-block', marginTop: 16 }}>Back to feed</Link>
          </div>
        </section>

        <section>
          {editing && (
            <form className="panel profile-form" onSubmit={handleSave} style={{ marginBottom: 14 }}>
              <h2 className="section-title">Profile editor</h2>
              <input name="headline" placeholder="Headline" value={form.headline} onChange={(e) => setForm({ ...form, headline: e.target.value })} />
              <input name="company" placeholder="School, college, or company" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
              <input name="location" placeholder="Location" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
              <input name="website" placeholder="Website URL" value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} />
              <textarea name="bio" placeholder="Professional summary" rows={4} value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} />
              <input name="skills" placeholder="Skills, comma separated" value={form.skills} onChange={(e) => setForm({ ...form, skills: e.target.value })} />
              <input name="coverColor" type="color" value={form.coverColor} onChange={(e) => setForm({ ...form, coverColor: e.target.value })} style={{ width: 72, height: 44, padding: 4 }} />
              <button className="primary-button" type="submit">Save profile</button>
            </form>
          )}

          <section className="panel" style={{ marginBottom: 14 }}>
            <h2 className="section-title">Activity</h2>
            <p className="muted">{posts.length} posts from {profile.name}. Recent work, ideas, questions, and updates appear here.</p>
          </section>

          {posts.length === 0 ? (
            <div className="empty">No posts yet.</div>
          ) : (
            posts.map((post) => (
              <PostCard key={post._id} post={post} onDelete={(deletedId) => setPosts(posts.filter((p) => p._id !== deletedId))} />
            ))
          )}
        </section>
      </div>
    </main>
  );
};

export default Profile;
