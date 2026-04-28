function LearningPaths() {
  return (
    <div>
      <h1 style={{ marginBottom: '5px' }}>Learning Paths</h1>
      <p style={{ color: '#888', marginBottom: '30px' }}>Structured journeys to reach your career goals.</p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>

        <div style={{ border: '2px solid #1D9E75', borderRadius: '12px', padding: '20px', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ width: '50px', height: '50px', borderRadius: '10px', background: '#E1F5EE', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', flexShrink: 0 }}>🎯</div>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
              <p style={{ fontWeight: '500', fontSize: '15px', margin: 0 }}>ML Engineer — Industry Ready</p>
              <span style={{ fontSize: '11px', background: '#E1F5EE', color: '#085041', padding: '3px 10px', borderRadius: '20px' }}>Active</span>
            </div>
            <p style={{ fontSize: '12px', color: '#888', marginBottom: '10px' }}>12 courses · 180 hours · Intermediate to Advanced</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <p style={{ fontSize: '12px', fontWeight: '500', color: '#1D9E75', margin: 0 }}>38%</p>
              <div style={{ background: '#eee', borderRadius: '4px', height: '6px', flex: 1 }}>
                <div style={{ background: '#1D9E75', width: '38%', height: '6px', borderRadius: '4px' }}></div>
              </div>
              <p style={{ fontSize: '11px', color: '#888', margin: 0 }}>5 of 12 completed</p>
            </div>
          </div>
        </div>

        <div style={{ border: '1px solid #eee', borderRadius: '12px', padding: '20px', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ width: '50px', height: '50px', borderRadius: '10px', background: '#EEEDFE', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', flexShrink: 0 }}>🌐</div>
          <div style={{ flex: 1 }}>
            <p style={{ fontWeight: '500', fontSize: '15px', marginBottom: '4px' }}>Full Stack Web Developer</p>
            <p style={{ fontSize: '12px', color: '#888', marginBottom: '10px' }}>10 courses · 140 hours · Beginner to Advanced</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <p style={{ fontSize: '12px', fontWeight: '500', color: '#1D9E75', margin: 0 }}>0%</p>
              <div style={{ background: '#eee', borderRadius: '4px', height: '6px', flex: 1 }}>
                <div style={{ background: '#1D9E75', width: '0%', height: '6px', borderRadius: '4px' }}></div>
              </div>
              <p style={{ fontSize: '11px', color: '#888', margin: 0 }}>0 of 10 completed</p>
            </div>
          </div>
        </div>

        <div style={{ border: '1px solid #eee', borderRadius: '12px', padding: '20px', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ width: '50px', height: '50px', borderRadius: '10px', background: '#FAEEDA', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', flexShrink: 0 }}>📊</div>
          <div style={{ flex: 1 }}>
            <p style={{ fontWeight: '500', fontSize: '15px', marginBottom: '4px' }}>Data Scientist — Complete Path</p>
            <p style={{ fontSize: '12px', color: '#888', marginBottom: '10px' }}>15 courses · 220 hours · Beginner to Advanced</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <p style={{ fontSize: '12px', fontWeight: '500', color: '#1D9E75', margin: 0 }}>0%</p>
              <div style={{ background: '#eee', borderRadius: '4px', height: '6px', flex: 1 }}>
                <div style={{ background: '#1D9E75', width: '0%', height: '6px', borderRadius: '4px' }}></div>
              </div>
              <p style={{ fontSize: '11px', color: '#888', margin: 0 }}>0 of 15 completed</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

export default LearningPaths