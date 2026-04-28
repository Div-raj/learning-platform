
function Dashboard() {
    return (
        <div>

            <h1 style={{ marginBottom:'5px'}}> Good Morning, Arjun</h1>
            <p style={{ color:'#888', marginBottom:'30px'}}>Your AI-powered learning recommendations are ready.</p>

            <div style={{display:'flex', gap:'16px',marginBottom:'30px'}}>

                <div style={{ background:'#f5f5f5',padding:'16px',borderRadius:'10px',flex:1}}>
                    <p style={{fontSize:'12px',color:'#888'}}>Course enrolled</p>
                    <h2>12</h2>
                    <p style={{fontSize:'12px',color:'#888'}}>3 in progress</p>
                </div>

                <div style={{background:'#f5f5f5',padding:'16px',borderRadius:'10px',flex:1}}>
                    <p style={{fontSize:'12px',color:'#888',}}>Hours learned</p>
                    <h2>47</h2>
                    <p style={{fontSize:'12px',color:'#888'}}>+6 this week</p>
                </div>
                <div style={{background:'#f5f5f5',padding:'16px',borderRadius:'10px',flex:1}}>
                    <p style={{ fontSize: '12px',color:'#888'}}>Streak</p>
                    <h2>14</h2>
                    <p style={{ fontSize:'12px',color:'#888'}}>days in a row</p>
                </div>

                <div style={{ background:'#f5f5f5',padding:'16px',borderRadius:'10px',flex:1}}>
                    <p style={{ fontSize:'12px',color:'#888'}}>Skill score</p>
                    <h2>820</h2>
                    <p style={{fontSize:'12px',color:'#888'}}>Top 18%</p>
                </div>

            </div>

            <div style={{ background:'#e1f5ee', border:'1px solid #5dcaa5', borderRadius:'12px', padding:'16px 20px', marginBottom:'30px', display:'flex', alignItems:'center', gap:'16px'}}>
                <div style={{width:'42px', height:'42px', borderRadius:'50%', background:'#1d9e75', display:'flex', alignItems:'center', justifyContent:'center',flexShrink:0}}>
                    <span style={{ color :'white', fontSize:'18px'}}>✦</span>
                </div>

                <div style={{flex:1}}>
                    <p style={{ fontWeight:'500', color:'#04342c', marginBottom:'4px'}}>AI recommendation update</p>
                    <p style={{ fontSize:'13px', color:'#085041',lineHeight:'1.5',margin:0}}>Based on your Python progress and ML engineer goal, your next best step is <strong>Neural Networks from Scratch</strong> — 94% match.</p>
                </div>

                <button
                onMouseEnter={e => {
                    e.target.style.background = '#1d9e75'
                    e.target.style.color = 'white'}}
                onMouseLeave= { e => {e.target.style.background = 'transparent'
                 e.target.style.color = '#0f6e56'}}
                style={{ fontSize:'12px', padding:'8px 16px', border:'1px solid #1d9e75', borderRadius:'8px', background:'transparent',color:'#0f6e56', cursor:'pointer', whiteSpace:'nowrap',transition:'all 0.2s'}}>
                    View all
                </button>
                

            </div>

            <div>
                <h2 style={{ marginBottom:'15px'}}>Recommended for you</h2>

                <div style={{ display:'flex',gap:'16px'}}>

                    <div style={{ border:'1px solid #eee', borderRadius:'10px',overflow:'hidden', flex:1}}>
                    <div style={{ background:'#e1f5ee',height:'80px',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'30px'}}> 🤯🧠</div>
                        <div style={{ padding:'12px'}}>
                        <p style={{ fontWeight:'500',marginBottom:'6px'}}>Neural Networks from Scratch</p>
                        <p style={{fontSize:'12px', color:'#888'}}>Dr. Priya Nair -  28h - ⭐⭐⭐⭐⭐</p>
                        <p style={{fontSize:'11px',background:'#e1f5ee',color:'#085041',padding:'3px 8px', borderRadius:'20px',display:'inline-block',marginTop:'8px'}}> 94% match</p>
                        </div>
                    </div>

                    <div style={{ border:'1px solid #eee', borderRadius:'10px',overflow:'hidden', flex:1}}>
                    <div style={{ background:'#eeedfe',height:'80px',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'30px'}}>🚀🚀</div>
                        <div style={{ padding:'12px'}}>
                        <p style={{ fontWeight:'500',marginBottom:'6px'}}>MLops and model Deployment</p>
                        <p style={{fontSize:'12px', color:'#888'}}>Dr. Siddharth -  22h - ⭐⭐⭐⭐⭐</p>
                        <p style={{fontSize:'11px',background:'#eeedfe',color:'#3c3489',padding:'3px 8px', borderRadius:'20px',display:'inline-block',marginTop:'8px'}}>89% match</p>
                        </div>
                    </div>

                    <div style={{ border:'1px solid #eee', borderRadius:'10px',overflow:'hidden', flex:1}}>
                    <div style={{ background:'#faeeda',height:'80px',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'30px'}}>🐍🐍</div>
                        <div style={{ padding:'12px'}}>
                        <p style={{ fontWeight:'500',marginBottom:'6px'}}>Advance python for data science</p>
                        <p style={{fontSize:'12px', color:'#888'}}>Dr. Meera -  18h - ⭐⭐⭐⭐⭐</p>
                        <p style={{fontSize:'11px',background:'#faeeda',color:'#633806',padding:'3px 8px', borderRadius:'20px',display:'inline-block',marginTop:'8px'}}>85% match</p>
                        </div>
                    </div>

                    
                </div>
            </div>

            <div style={{marginTop : '30px'}}>
            <h2 style={{marginBottom : '15px' }}> Continue Learning</h2>

            <div style={{display: 'flex',gap: '16px'}}>

                <div style={{border: '1px solid #eee', borderRadius:'10px',overflow:'hidden',flex:1}}>
                    <div style={{background:'#e6f1fb',height:'80px',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'30px'}}>📊</div>
                    <div style={{padding:'12px'}}>
                        <p style={{fontWeight:'500',marginBottom:'6px'}}>Applied ML with scikit-learn</p>
                        <p style={{ fontSize: '12px', color: '#888', marginBottom: '8px' }}>Kavya Menon · 16h left</p>
                        <div style={{ background: '#eee', borderRadius: '4px', height: '6px' }}>
                            <div style={{ background: '#1D9E75', width: '62%', height: '6px', borderRadius: '4px' }}></div>
                        </div>
                        <p style={{ fontSize: '11px', color: '#888', marginTop: '4px' }}>62% complete</p>
                    </div>
                </div>

                <div style={{ border: '1px solid #eee', borderRadius: '10px', overflow: 'hidden', flex: 1 }}>
                    <div style={{ background: '#FBEAF0', height: '80px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '30px' }}>🗄️</div>
                    <div style={{ padding: '12px' }}>
                        <p style={{ fontWeight: '500', marginBottom: '6px' }}>SQL for Data Analysis</p>
                        <p style={{ fontSize: '12px', color: '#888', marginBottom: '8px' }}>Rajan Verma · 4h left</p>
                        <div style={{ background: '#eee', borderRadius: '4px', height: '6px' }}>
                            <div style={{ background: '#1D9E75', width: '83%', height: '6px', borderRadius: '4px' }}></div>
                        </div>
                        <p style={{ fontSize: '11px', color: '#888', marginTop: '4px' }}>83% complete</p>
                    </div>
                </div>

                <div style={{ border: '1px solid #eee', borderRadius: '10px', overflow: 'hidden', flex: 1 }}>
                    <div style={{ background: '#EAF3DE', height: '80px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '30px' }}>☁️</div>
                    <div style={{ padding: '12px' }}>
                        <p style={{ fontWeight: '500', marginBottom: '6px' }}>AWS Fundamentals for ML</p>
                        <p style={{ fontSize: '12px', color: '#888', marginBottom: '8px' }}>Ananya Shah · 22h left</p>
                        <div style={{ background: '#eee', borderRadius: '4px', height: '6px' }}>
                            <div style={{ background: '#1D9E75', width: '28%', height: '6px', borderRadius: '4px' }}></div>
                        </div>
                        <p style={{ fontSize: '11px', color: '#888', marginTop: '4px' }}>28% complete</p>
                    </div>
                </div>

            </div>

        </div>

        <div style={{ marginTop: '30px', marginBottom: '30px' }}>
            <h2 style={{ marginBottom: '15px' }}>Your Learning Path</h2>

            <div style={{ border: '1px solid #eee', borderRadius: '12px', padding: '20px', display: 'flex', alignItems: 'center', gap: '20px' }}>
    
                <div style={{ width: '50px', height: '50px', borderRadius: '10px', background: '#E1F5EE', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', flexShrink: 0 }}>🎯</div>

                <div style={{ flex: 1 }}>
                    <p style={{ fontWeight: '500', fontSize: '15px', marginBottom: '4px' }}>ML Engineer — Industry Ready</p>
                    <p style={{ fontSize: '12px', color: '#888', marginBottom: '10px' }}>12 courses · 180 hours · Intermediate to Advanced</p>
      
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <p style={{ fontSize: '12px', fontWeight: '500', color: '#1D9E75', flexShrink: 0 }}>38%</p>
                        <div style={{ background: '#eee', borderRadius: '4px', height: '6px', flex: 1 }}>
                            <div style={{ background: '#1D9E75', width: '38%', height: '6px', borderRadius: '4px' }}></div>
                        </div>
                        <p style={{ fontSize: '11px', color: '#888', flexShrink: 0 }}>5 of 12 completed</p>
                    </div>
                </div>

                <button
                    onMouseEnter={e => {
                        e.target.style.background = '#1D9E75'
                        e.target.style.color = 'white'
                    }}
                    onMouseLeave={e => {
                        e.target.style.background = 'transparent'
                        e.target.style.color = '#666'
                    }}
                    style={{ fontSize: '12px', padding: '8px 16px', border: '1px solid #eee', borderRadius: '8px', background: 'transparent', color: '#666', cursor: 'pointer', whiteSpace: 'nowrap', transition: 'all 0.2s' }}
                    >
                        View Path ↗
                </button>

            </div>
        </div>

        <div style={{ display: 'flex', gap: '16px', marginBottom: '30px' }}>

            <div style={{ flex: 1, border: '1px solid #eee', borderRadius: '12px', padding: '16px 20px' }}>
                <h3 style={{ marginBottom: '16px' }}>Recent Activity</h3>

                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', paddingBottom: '12px', borderBottom: '1px solid #eee' }}>
                    <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: '#E1F5EE', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>📝</div>
                    <div>
                        <p style={{ fontSize: '12px', fontWeight: '500', margin: 0 }}>Completed: Decision Trees Quiz</p>
                        <p style={{ fontSize: '11px', color: '#888', margin: 0 }}>2h ago · Score 92%</p>
                    </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', paddingBottom: '12px', borderBottom: '1px solid #eee', paddingTop: '12px' }}>
                    <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: '#EEEDFE', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>▶️</div>
                <div>
                    <p style={{ fontSize: '12px', fontWeight: '500', margin: 0 }}>Watched: Gradient Descent Explained</p>
                    <p style={{ fontSize: '11px', color: '#888', margin: 0 }}>Yesterday · 42 min</p>
                </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', paddingBottom: '12px', borderBottom: '1px solid #eee', paddingTop: '12px' }}>
                <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: '#FAEEDA', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>🏆</div>
                <div>
                    <p style={{ fontSize: '12px', fontWeight: '500', margin: 0 }}>Badge Earned: Python Proficient</p>
                    <p style={{ fontSize: '11px', color: '#888', margin: 0 }}>3 days ago</p>
                </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', paddingTop: '12px' }}>
                <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: '#E6F1FB', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>💬</div>
                <div>
                    <p style={{ fontSize: '12px', fontWeight: '500', margin: 0 }}>Forum: Asked about Overfitting</p>
                    <p style={{ fontSize: '11px', color: '#888', margin: 0 }}>5 days ago · 7 replies</p>
                </div>
            </div>
        </div>

        <div style={{ flex: 1, border: '1px solid #eee', borderRadius: '12px', padding: '16px 20px' }}>
            <h3 style={{ marginBottom: '8px' }}>Ask your AI Tutor</h3>
            <p style={{ fontSize: '12px', color: '#888', marginBottom: '16px', lineHeight: '1.6' }}>Get instant explanations, help with assignments, or explore any concept from your courses.</p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <button
            onMouseEnter={e => {
                e.target.style.background = '#E1F5EE'
                e.target.style.borderColor = '#5DCAA5'
                e.target.style.color = '#085041'
            }}
            onMouseLeave={e => {
                e.target.style.background = '#f5f5f5'
                e.target.style.borderColor = '#eee'
                e.target.style.color = '#444'
            }}
            style={{ textAlign: 'left', padding: '10px 12px', border: '1px solid #eee', borderRadius: '8px', background: '#f5f5f5', fontSize: '12px', color: '#444', cursor: 'pointer', transition: 'all 0.2s' }}
            >
            Explain backpropagation simply ↗
            </button>

            <button
            onMouseEnter={e => {
                e.target.style.background = '#E1F5EE'
                e.target.style.borderColor = '#5DCAA5'
                e.target.style.color = '#085041'
            }}
            onMouseLeave={e => {
                e.target.style.background = '#f5f5f5'
                e.target.style.borderColor = '#eee'
                e.target.style.color = '#444'
            }}
            style={{ textAlign: 'left', padding: '10px 12px', border: '1px solid #eee', borderRadius: '8px', background: '#f5f5f5', fontSize: '12px', color: '#444', cursor: 'pointer', transition: 'all 0.2s' }}
            >
            Fill my knowledge gaps ↗
            </button>

            <button
            onMouseEnter={e => {
                e.target.style.background = '#E1F5EE'
                e.target.style.borderColor = '#5DCAA5'
                e.target.style.color = '#085041'
            }}
            onMouseLeave={e => {
                e.target.style.background = '#f5f5f5'
                e.target.style.borderColor = '#eee'
                e.target.style.color = '#444'
            }}
            style={{ textAlign: 'left', padding: '10px 12px', border: '1px solid #eee', borderRadius: '8px', background: '#f5f5f5', fontSize: '12px', color: '#444', cursor: 'pointer', transition: 'all 0.2s' }}
            >
            Build my study plan ↗
            </button>
            </div>
        </div>

        </div> 

        </div>
    )

}


export default Dashboard