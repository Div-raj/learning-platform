function MyCourses() {
  return (
    <div>
      <h1 style={{ marginBottom: '5px' }}>My Courses</h1>
      <p style={{ color: '#888', marginBottom: '30px' }}>All your enrolled courses in one place.</p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>

        <div style={{ border: '1px solid #eee', borderRadius: '12px', padding: '16px 20px', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ width: '50px', height: '50px', borderRadius: '10px', background: '#E1F5EE', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', flexShrink: 0 }}>🧠</div>
          <div style={{ flex: 1 }}>
            <p style={{ fontWeight: '500', marginBottom: '4px' }}>Neural Networks from Scratch</p>
            <p style={{ fontSize: '12px', color: '#888' }}>Dr. Priya Nair · 28h total</p>
            <div style={{ background: '#eee', borderRadius: '4px', height: '6px', marginTop: '8px' }}>
              <div style={{ background: '#1D9E75', width: '0%', height: '6px', borderRadius: '4px' }}></div>
            </div>
          </div>
          <p style={{ fontSize: '11px', background: '#E1F5EE', color: '#085041', padding: '3px 10px', borderRadius: '20px' }}>Not started</p>
        </div>

        <div style={{ border: '1px solid #eee', borderRadius: '12px', padding: '16px 20px', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ width: '50px', height: '50px', borderRadius: '10px', background: '#E6F1FB', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', flexShrink: 0 }}>📊</div>
          <div style={{ flex: 1 }}>
            <p style={{ fontWeight: '500', marginBottom: '4px' }}>Applied ML with scikit-learn</p>
            <p style={{ fontSize: '12px', color: '#888' }}>Kavya Menon · 16h left</p>
            <div style={{ background: '#eee', borderRadius: '4px', height: '6px', marginTop: '8px' }}>
              <div style={{ background: '#1D9E75', width: '62%', height: '6px', borderRadius: '4px' }}></div>
            </div>
          </div>
          <p style={{ fontSize: '11px', background: '#E6F1FB', color: '#0C447C', padding: '3px 10px', borderRadius: '20px' }}>62% done</p>
        </div>

        <div style={{ border: '1px solid #eee', borderRadius: '12px', padding: '16px 20px', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ width: '50px', height: '50px', borderRadius: '10px', background: '#FBEAF0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', flexShrink: 0 }}>🗄️</div>
          <div style={{ flex: 1 }}>
            <p style={{ fontWeight: '500', marginBottom: '4px' }}>SQL for Data Analysis</p>
            <p style={{ fontSize: '12px', color: '#888' }}>Rajan Verma · 4h left</p>
            <div style={{ background: '#eee', borderRadius: '4px', height: '6px', marginTop: '8px' }}>
              <div style={{ background: '#1D9E75', width: '83%', height: '6px', borderRadius: '4px' }}></div>
            </div>
          </div>
          <p style={{ fontSize: '11px', background: '#FBEAF0', color: '#8C1F40', padding: '3px 10px', borderRadius: '20px' }}>83% done</p>
        </div>

      </div>
    </div>
  )
}

export default MyCourses