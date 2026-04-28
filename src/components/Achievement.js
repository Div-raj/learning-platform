function Achievements() {
  return (
    <div>
      <h1 style={{ marginBottom: '5px' }}>Achievements</h1>
      <p style={{ color: '#888', marginBottom: '30px' }}>Your badges and milestones so far.</p>

      <div style={{ display: 'flex', gap: '16px', marginBottom: '30px' }}>
        <div style={{ background: '#f5f5f5', padding: '16px', borderRadius: '10px', flex: 1, textAlign: 'center' }}>
          <p style={{ fontSize: '12px', color: '#888', marginBottom: '6px' }}>Badges earned</p>
          <h2>8</h2>
        </div>
        <div style={{ background: '#f5f5f5', padding: '16px', borderRadius: '10px', flex: 1, textAlign: 'center' }}>
          <p style={{ fontSize: '12px', color: '#888', marginBottom: '6px' }}>Courses completed</p>
          <h2>5</h2>
        </div>
        <div style={{ background: '#f5f5f5', padding: '16px', borderRadius: '10px', flex: 1, textAlign: 'center' }}>
          <p style={{ fontSize: '12px', color: '#888', marginBottom: '6px' }}>Current streak</p>
          <h2>14 days</h2>
        </div>
      </div>

      <h2 style={{ marginBottom: '16px' }}>Your Badges</h2>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>

        <div style={{ border: '1px solid #eee', borderRadius: '12px', padding: '20px', textAlign: 'center' }}>
          <div style={{ fontSize: '36px', marginBottom: '10px' }}>🐍</div>
          <p style={{ fontWeight: '500', fontSize: '13px', marginBottom: '4px' }}>Python Proficient</p>
          <p style={{ fontSize: '11px', color: '#888' }}>Earned 3 days ago</p>
        </div>

        <div style={{ border: '1px solid #eee', borderRadius: '12px', padding: '20px', textAlign: 'center' }}>
          <div style={{ fontSize: '36px', marginBottom: '10px' }}>🗄️</div>
          <p style={{ fontWeight: '500', fontSize: '13px', marginBottom: '4px' }}>SQL Master</p>
          <p style={{ fontSize: '11px', color: '#888' }}>Earned 1 week ago</p>
        </div>

        <div style={{ border: '1px solid #eee', borderRadius: '12px', padding: '20px', textAlign: 'center' }}>
          <div style={{ fontSize: '36px', marginBottom: '10px' }}>🔥</div>
          <p style={{ fontWeight: '500', fontSize: '13px', marginBottom: '4px' }}>14 Day Streak</p>
          <p style={{ fontSize: '11px', color: '#888' }}>Earned today</p>
        </div>

        <div style={{ border: '1px solid #eee', borderRadius: '12px', padding: '20px', textAlign: 'center' }}>
          <div style={{ fontSize: '36px', marginBottom: '10px' }}>📊</div>
          <p style={{ fontWeight: '500', fontSize: '13px', marginBottom: '4px' }}>Data Explorer</p>
          <p style={{ fontSize: '11px', color: '#888' }}>Earned 2 weeks ago</p>
        </div>

        <div style={{ border: '1px solid #eee', borderRadius: '12px', padding: '20px', textAlign: 'center' }}>
          <div style={{ fontSize: '36px', marginBottom: '10px' }}>🧠</div>
          <p style={{ fontWeight: '500', fontSize: '13px', marginBottom: '4px' }}>ML Beginner</p>
          <p style={{ fontSize: '11px', color: '#888' }}>Earned 1 month ago</p>
        </div>

        <div style={{ border: '1px solid #eee', borderRadius: '12px', padding: '20px', textAlign: 'center' }}>
          <div style={{ fontSize: '36px', marginBottom: '10px' }}>⭐</div>
          <p style={{ fontWeight: '500', fontSize: '13px', marginBottom: '4px' }}>First Course Done</p>
          <p style={{ fontSize: '11px', color: '#888' }}>Earned 2 months ago</p>
        </div>

        <div style={{ border: '1px solid #eee', borderRadius: '12px', padding: '20px', textAlign: 'center', opacity: '0.4' }}>
          <div style={{ fontSize: '36px', marginBottom: '10px' }}>🚀</div>
          <p style={{ fontWeight: '500', fontSize: '13px', marginBottom: '4px' }}>MLOps Ready</p>
          <p style={{ fontSize: '11px', color: '#888' }}>Complete MLOps course</p>
        </div>

        <div style={{ border: '1px solid #eee', borderRadius: '12px', padding: '20px', textAlign: 'center', opacity: '0.4' }}>
          <div style={{ fontSize: '36px', marginBottom: '10px' }}>🏆</div>
          <p style={{ fontWeight: '500', fontSize: '13px', marginBottom: '4px' }}>Path Complete</p>
          <p style={{ fontSize: '11px', color: '#888' }}>Finish ML Engineer path</p>
        </div>

      </div>
    </div>
  )
}

export default Achievements