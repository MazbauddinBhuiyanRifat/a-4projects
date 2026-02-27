const jobs = [
  {
    id: 1,
    company: "Mobile First Corp",
    title: "React Native Developer",
    location: "Remote",
    type: "Full-time",
    salary: "$130,000 - $175,000",
    desc: "Build cross-platform mobile apps using React Native. Work on products used by millions worldwide.",
    status: "not-applied",
  },
  {
    id: 2,
    company: "WebFlow Agency",
    title: "Web Designer & Developer",
    location: "Los Angeles, CA",
    type: "Part-time",
    salary: "$80,000 - $120,000",
    desc: "Create stunning web experiences for high-profile clients. Portfolio and modern web design experience required.",
    status: "not-applied",
  },
  {
    id: 3,
    company: "DataViz Solutions",
    title: "Data Visualization Specialist",
    location: "Boston, MA",
    type: "Full-time",
    salary: "$125,000 - $165,000",
    desc: "Transform complex data into compelling visualizations. Required: D3.js, React, and strong analytical thinking.",
    status: "not-applied",
  },
  {
    id: 4,
    company: "CloudSync Inc",
    title: "Backend Engineer",
    location: "Austin, TX",
    type: "Full-time",
    salary: "$110,000 - $145,000",
    desc: "Design and maintain scalable APIs. Node.js, PostgreSQL, and cloud platform experience needed.",
    status: "not-applied",
  },
  {
    id: 5,
    company: "PixelCraft Studio",
    title: "UI/UX Designer",
    location: "Remote",
    type: "Contract",
    salary: "$70,000 - $95,000",
    desc: "Create user-centered designs for web and mobile. Proficiency in Figma and accessibility knowledge required.",
    status: "not-applied",
  },
  {
    id: 6,
    company: "FinTrack AI",
    title: "ML Engineer",
    location: "San Francisco, CA",
    type: "Full-time",
    salary: "$150,000 - $200,000",
    desc: "Build and deploy ML models for financial analytics. Python, TensorFlow, and LLM experience preferred.",
    status: "not-applied",
  },
  {
    id: 7,
    company: "DevOps Labs",
    title: "Site Reliability Engineer",
    location: "New York, NY",
    type: "Full-time",
    salary: "$130,000 - $160,000",
    desc: "Ensure reliability of production systems. Strong background in Kubernetes, CI/CD, and monitoring tools.",
    status: "not-applied",
  },
  {
    id: 8,
    company: "EduTech Global",
    title: "Full Stack Developer",
    location: "Chicago, IL",
    type: "Full-time",
    salary: "$95,000 - $130,000",
    desc: "Build and maintain learning management systems. React, Django, and REST API experience required.",
    status: "not-applied",
  },
];        
 
  let currentTab = 'all';

  
  function updateStats() {
    let total     = jobs.length;
    let interview = 0;
    let rejected  = 0;

    for (let i = 0; i < jobs.length; i++) {
      if (jobs[i].status === 'interview')
         interview++;
      if (jobs[i].status === 'rejected')
          rejected++;
    }

    document.getElementById('stat-total').textContent     = total;
    document.getElementById('stat-interview').textContent = interview;
    document.getElementById('stat-rejected').textContent  = rejected;
  }

 
  function setTab(tab) {
    currentTab = tab;
    document.getElementById('tab-all').classList.remove('active');
    document.getElementById('tab-interview').classList.remove('active');
    document.getElementById('tab-rejected').classList.remove('active');
    document.getElementById('tab-' + tab).classList.add('active');
  renderJobs();
  }

  function setStatus(id, newStatus) {
    for (let i = 0; i < jobs.length; i++) {
      if (jobs[i].id === id) {
        if (jobs[i].status === newStatus) {
          
          jobs[i].status = 'not-applied';
        } else {
          jobs[i].status = newStatus;
        }
        break;
      }
    }
    updateStats();
    renderJobs();
  }
  function deleteJob(id) {
    let newList = [];
    for (let i = 0; i < jobs.length; i++) {
      if (jobs[i].id !== id) {
        newList.push(jobs[i]);
      }
    }
    jobs = newList;

    updateStats();
    renderJobs();
  }

  
  function renderJobs() {
    let list = document.getElementById('job-list');

   
    let filtered = [];
    for (let i = 0; i < jobs.length; i++) {
      if (currentTab === 'all') {
        filtered.push(jobs[i]);
      } else if (jobs[i].status === currentTab) {
        filtered.push(jobs[i]);
      }
    }
    if (filtered.length === 1) {
      document.getElementById('jobs-count').textContent = '1 job';
    } else {
      document.getElementById('jobs-count').textContent = filtered.length + ' jobs';
    }
    if (filtered.length === 0) {
      list.innerHTML = '<div class="empty-state"><div class="emoji "><img src="jobs.png"></div>No jobs here yet.</div>';
      return;
    }
    let html = '';

    for (let i = 0; i < filtered.length; i++) {
      let job = filtered[i];

      
      let badgeText  = 'NOT APPLIED';
      let badgeClass = 'badge-not-applied';

      if (job.status === 'interview') {
        badgeText  = 'INTERVIEW';
        badgeClass = 'badge-interview';
      } else if (job.status === 'rejected') {
        badgeText  = 'REJECTED';
        badgeClass = 'badge-rejected';
      }

     
      let interviewClass = 'btn-interview';
      if (job.status === 'interview') interviewClass += ' is-active';

      
      let rejectedClass = 'btn-rejected';
      if (job.status === 'rejected') rejectedClass += ' is-active';
 html += `
        <div class="job-card">

          <div class="card-top">
            <div>
              <div class="company-name">${job.company}</div>
              <div class="job-title">${job.title}</div>
              <div class="job-meta">${job.location} &bull; ${job.type} &bull; ${job.salary}</div>
            </div>
            <button class="trash-btn" onclick="deleteJob(${job.id})">
              <svg width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <polyline points="3 6 5 6 21 6"/>
                <path d="M19 6l-1 14H6L5 6"/>
                <path d="M10 11v6"/>
                <path d="M14 11v6"/>
                <path d="M9 6V4h6v2"/>
              </svg>
            </button>
          </div>

          <span class="status-badge ${badgeClass}">${badgeText}</span>

          <p class="job-desc">${job.desc}</p>

          <div class="action-btns">
            <button class="${interviewClass}" onclick="setStatus(${job.id}, 'interview')">INTERVIEW</button>
            <button class="${rejectedClass}"  onclick="setStatus(${job.id}, 'rejected')">REJECTED</button>
          </div>

        </div>
      `
     ; }

    list.innerHTML = html;
  }

 
  updateStats();
  renderJobs();
