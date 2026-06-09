import VideoTile from './VideoTile';

const VideoGrid = ({ localStream, peers }) => {
  const peerList   = Object.entries(peers);
  const totalCount = peerList.length + 1;

  const getGridStyle = () => {
    if (totalCount === 1) return { gridTemplateColumns: '1fr' };
    if (totalCount === 2) return { gridTemplateColumns: '1fr 1fr' };
    if (totalCount <= 4)  return { gridTemplateColumns: '1fr 1fr' };
    return { gridTemplateColumns: '1fr 1fr 1fr' };
  };

  return (
    <div style={{ ...s.grid, ...getGridStyle() }}>
      <VideoTile stream={localStream} userName="You" isLocal={true} />
      {peerList.map(([userId, peer]) => (
        <VideoTile
          key={userId}
          stream={peer.stream}
          userName={peer.userName}
        />
      ))}
    </div>
  );
};

const s = {
  grid: { display:'grid', gap:'12px', padding:'12px', flex:1, alignContent:'start' },
};

export default VideoGrid;