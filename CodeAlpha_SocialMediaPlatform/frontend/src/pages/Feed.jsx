import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getFeed, getUsers, followUser } from '../services/api';
import { useAuth } from '../context/AuthContext';
import CreatePost from '../components/CreatePost';
import PostCard from '../components/PostCard';

const demoProfessionals = [
  {
    _id: 'demo-geeksforgeeks-1',
    name: 'Ishaan Rao',
    headline: 'DSA Mentor and Technical Content Lead',
    company: 'GeeksforGeeks',
    location: 'Bengaluru, India',
    bio: 'Creates beginner-friendly coding roadmaps, DSA practice plans, and interview preparation resources for students.',
    skills: ['DSA', 'Java', 'Interview Prep'],
    highlights: ['Published 120+ practice problems', 'Mentors campus coding clubs', 'Runs weekly mock interviews'],
    demo: true,
  },
  {
    _id: 'demo-geeksforgeeks-2',
    name: 'Meera Kapoor',
    headline: 'Full Stack Educator for Coding Bootcamps',
    company: 'Geeks for Geeks',
    location: 'Hyderabad, India',
    bio: 'Helps college students build portfolio-ready MERN stack projects and prepare for internships.',
    skills: ['React', 'Node.js', 'Teaching'],
    highlights: ['Built project-based learning tracks', 'Guides student capstone teams', 'Reviews resumes and GitHub profiles'],
    demo: true,
  },
  {
    _id: 'demo-google-1',
    name: 'Aarav Menon',
    headline: 'Product Engineer working on scalable web platforms',
    company: 'Google',
    location: 'Gurugram, India',
    bio: 'Works on performance, reliability, and developer experience for large web applications.',
    skills: ['System Design', 'Go', 'Cloud'],
    highlights: ['Designs high-scale APIs', 'Writes about distributed systems', 'Mentors early-career engineers'],
    demo: true,
  },
  {
    _id: 'demo-google-2',
    name: 'Naina Sharma',
    headline: 'UX Researcher focused on enterprise collaboration',
    company: 'Google',
    location: 'Mumbai, India',
    bio: 'Studies how teams collaborate, communicate, and make decisions inside complex products.',
    skills: ['UX Research', 'Accessibility', 'Design Systems'],
    highlights: ['Runs user interviews', 'Improves accessibility flows', 'Partners with product designers'],
    demo: true,
  },
  {
    _id: 'demo-microsoft-1',
    name: 'Kabir Thomas',
    headline: 'Cloud Solutions Architect for developer tools',
    company: 'Microsoft',
    location: 'Pune, India',
    bio: 'Supports teams moving applications to cloud-native architecture and automated delivery pipelines.',
    skills: ['Azure', 'DevOps', 'Architecture'],
    highlights: ['Creates cloud migration plans', 'Reviews security posture', 'Leads DevOps workshops'],
    demo: true,
  },
  {
    _id: 'demo-amazon-1',
    name: 'Riya Nair',
    headline: 'Backend Engineer building high-volume commerce systems',
    company: 'Amazon',
    location: 'Chennai, India',
    bio: 'Builds resilient backend services for transactions, inventory, and customer experiences.',
    skills: ['Distributed Systems', 'Java', 'APIs'],
    highlights: ['Optimizes service latency', 'Owns API reliability', 'Coaches backend interview prep'],
    demo: true,
  },
];

const matchesSearch = (person, value) => {
  const query = value.trim().toLowerCase().replace(/\s+/g, '');
  if (!query) return true;
  const target = [
    person.name,
    person.headline,
    person.company,
    ...(person.skills || []),
  ].join(' ').toLowerCase().replace(/\s+/g, '');
  return target.includes(query);
};

const Feed = () => {
  const { user } = useAuth();
  const [posts, setPosts] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState('home');
  const [search, setSearch] = useState('');
  const [previewPerson, setPreviewPerson] = useState(null);

  const loadFeed = async (feedType) => {
    setLoading(true);
    try {
      const typeParam = feedType === 'home' ? '' : feedType;
      const { data } = await getFeed(typeParam);
      setPosts(data);
    } catch {
      alert('Failed to load feed');
    }
    setLoading(false);
  };

  const loadSuggestions = async (value = search) => {
    try {
      const { data } = await getUsers(value);
      const databaseResults = data.slice(0, 8);
      const demoResults = demoProfessionals.filter((person) => matchesSearch(person, value));
      const merged = [...databaseResults, ...demoResults]
        .filter((person, index, list) => list.findIndex((item) => item._id === person._id) === index)
        .slice(0, 8);
      setSuggestions(merged);
    } catch {
      setSuggestions(demoProfessionals.filter((person) => matchesSearch(person, value)).slice(0, 8));
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadFeed(view);
  }, [view]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadSuggestions('');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    loadSuggestions(search);
  };

  const handleFollow = async (id) => {
    try {
      await followUser(id);
      setSuggestions(suggestions.filter((item) => item._id !== id));
    } catch {
      alert('Could not update connection');
    }
  };

  const totalLikes = posts.reduce((sum, post) => sum + (post.likes?.length || 0), 0);
  const totalComments = posts.reduce((sum, post) => sum + (post.commentCount || 0), 0);

  return (
    <main className="page">
      <section className="hero-strip">
        <div>
          <h1>Build your professional network</h1>
          <p>Share ideas, discover talent, follow leaders, and keep a polished public profile.</p>
        </div>
        <div className="hero-metrics">
          <div className="metric-pill"><strong>{posts.length}</strong> posts</div>
          <div className="metric-pill"><strong>{totalLikes}</strong> reactions</div>
          <div className="metric-pill"><strong>{totalComments}</strong> comments</div>
        </div>
      </section>

      <div className="feed-grid">
        <aside className="left-rail">
          <section className="panel profile-mini">
            <div className="cover" style={{ background: user?.coverColor }} />
            <div className="mini-body">
              <div className="avatar">{user?.name?.[0]?.toUpperCase()}</div>
              <h3 className="section-title" style={{ marginTop: 10 }}>{user?.name}</h3>
              <p className="muted">{user?.headline || 'Add a headline to stand out'}</p>
              <div className="stat-row">
                <div className="stat"><strong>{posts.filter((p) => p.author?._id === user?._id).length}</strong><span className="muted">Posts</span></div>
                <div className="stat"><strong>{suggestions.length}</strong><span className="muted">Leads</span></div>
                <div className="stat"><strong>{totalLikes}</strong><span className="muted">Likes</span></div>
              </div>
              <Link to={`/profile/${user?._id}`} className="primary-button" style={{ display: 'block', textAlign: 'center', marginTop: 14 }}>Improve profile</Link>
            </div>
          </section>

          <section className="panel" style={{ marginTop: 14 }}>
            <h3 className="section-title">Career tools</h3>
            <p className="muted">Use posts for hiring, projects, learning notes, and expert questions.</p>
            <div className="badge-list">
              <span className="badge">Hiring</span>
              <span className="badge teal">Portfolio</span>
              <span className="badge gold">Mentoring</span>
            </div>
          </section>
        </aside>

        <section>
          <div className="tabs">
            {['home', 'following', 'trending'].map((type) => (
              <button key={type} onClick={() => setView(type)} className={`tab ${view === type ? 'active' : ''}`}>
                {type === 'home' ? 'For you' : type === 'following' ? 'Following' : 'Trending'}
              </button>
            ))}
          </div>

          <CreatePost onPostCreated={(newPost) => setPosts([newPost, ...posts])} />

          {loading ? (
            <div className="empty">Loading professional updates...</div>
          ) : posts.length === 0 ? (
            <div className="empty">No posts yet. Follow professionals or publish your first update.</div>
          ) : (
            posts.map((post) => (
              <PostCard key={post._id} post={post} onDelete={(id) => setPosts(posts.filter((p) => p._id !== id))} />
            ))
          )}
        </section>

        <aside className="right-rail">
          <section className="panel">
            <h3 className="section-title">Find professionals</h3>
            <form onSubmit={handleSearch}>
              <input
                className="search-input"
                placeholder="Search by name, role, school, college, company, skill"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </form>
            {suggestions.map((person) => (
              <div key={person._id} className="suggestion-row">
                {person.demo ? (
                  <div className="small-avatar">{person.name?.[0]?.toUpperCase()}</div>
                ) : (
                  <Link to={`/profile/${person._id}`} className="small-avatar">{person.name?.[0]?.toUpperCase()}</Link>
                )}
                <div style={{ flex: 1 }}>
                  {person.demo ? (
                    <strong className="post-author">{person.name}</strong>
                  ) : (
                    <Link to={`/profile/${person._id}`} className="post-author">{person.name}</Link>
                  )}
                  <p className="muted">{person.headline || person.company || 'Professional member'}</p>
                  <div className="badge-list compact">
                    <span className="badge gold">{person.company || 'School, college, or company'}</span>
                    {person.demo && <span className="badge teal">Sample</span>}
                  </div>
                </div>
                {person.demo ? (
                  <button className="ghost-button" onClick={() => setPreviewPerson(person)}>Preview</button>
                ) : (
                  <button className="ghost-button" onClick={() => handleFollow(person._id)}>Follow</button>
                )}
              </div>
            ))}
          </section>

          <section className="panel" style={{ marginTop: 14 }}>
            <h3 className="section-title">Network health</h3>
            <p className="muted">A complete profile and focused posts make the app feel closer to a real professional networking product.</p>
          </section>
        </aside>
      </div>

      {previewPerson && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label={`${previewPerson.name} profile preview`}>
          <section className="preview-modal">
            <div className="preview-cover" />
            <div className="preview-body">
              <button className="modal-close" onClick={() => setPreviewPerson(null)} aria-label="Close preview">Close</button>
              <div className="large-avatar">{previewPerson.name?.[0]?.toUpperCase()}</div>
              <h2 className="profile-name">{previewPerson.name}</h2>
              <p className="post-meta">{previewPerson.headline}</p>
              <p className="muted" style={{ marginTop: 8 }}>
                {[previewPerson.company, previewPerson.location].filter(Boolean).join(' · ')}
              </p>
              <p style={{ marginTop: 16 }}>{previewPerson.bio}</p>
              <div className="skill-list">
                {previewPerson.skills.map((skill) => <span key={skill} className="badge teal">{skill}</span>)}
              </div>
              <div className="preview-highlights">
                <h3 className="section-title">Highlights</h3>
                {previewPerson.highlights.map((item) => (
                  <p key={item} className="preview-highlight">{item}</p>
                ))}
              </div>
              <p className="muted" style={{ marginTop: 14 }}>
                This is a sample preview. Create this person as a real account in MongoDB to open a full profile and follow them.
              </p>
            </div>
          </section>
        </div>
      )}
    </main>
  );
};

export default Feed;
