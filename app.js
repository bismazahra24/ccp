/* Student Result Management System - Full CRUD Application */

/* ==========================================================================
   DATABASE
   ========================================================================== */

const DB = {
  depts: [
    { id:1, name:'Computer Science',        code:'CS',   hod:'Dr. Ahmed Khan',   status:'Active',   progs:2 },
    { id:2, name:'Business Administration', code:'BA',   hod:'Dr. Sara Ali',     status:'Active',   progs:3 },
    { id:3, name:'Electrical Engineering',  code:'EE',   hod:'Prof. Imran Shah', status:'Active',   progs:2 },
    { id:4, name:'Mathematics',             code:'MATH', hod:'Dr. Fatima Malik', status:'Inactive', progs:1 }
  ],
  
  progs: [
    { id:1, name:'BS Computer Science',        code:'BSCS', dept:1, dur:'4 Years', sems:8, status:'Active' },
    { id:2, name:'MS Computer Science',        code:'MSCS', dept:1, dur:'2 Years', sems:4, status:'Active' },
    { id:3, name:'BBA',                        code:'BBA',  dept:2, dur:'4 Years', sems:8, status:'Active' },
    { id:4, name:'MBA',                        code:'MBA',  dept:2, dur:'2 Years', sems:4, status:'Active' },
    { id:5, name:'BS Electrical Engineering',  code:'BSEE', dept:3, dur:'4 Years', sems:8, status:'Active' }
  ],
  
  sessions: [
    { id:1, name:'Spring 2024', start:'2024-01-15', end:'2024-05-30', sem:'Spring', yr:'2024', status:'Completed' },
    { id:2, name:'Fall 2024',   start:'2024-08-01', end:'2024-12-20', sem:'Fall',   yr:'2024', status:'Active'    },
    { id:3, name:'Spring 2025', start:'2025-01-15', end:'2025-05-30', sem:'Spring', yr:'2025', status:'Upcoming'  }
  ],
  
  subjects: [
    { id:1, name:'Programming Fundamentals', code:'CS101', dept:1, prog:1, credits:3, type:'Theory',     status:'Active' },
    { id:2, name:'Data Structures',          code:'CS201', dept:1, prog:1, credits:3, type:'Theory',     status:'Active' },
    { id:3, name:'Database Systems',         code:'CS301', dept:1, prog:1, credits:3, type:'Lab+Theory', status:'Active' },
    { id:4, name:'Operating Systems',        code:'CS401', dept:1, prog:1, credits:3, type:'Theory',     status:'Active' },
    { id:5, name:'Software Engineering',     code:'CS501', dept:1, prog:1, credits:3, type:'Theory',     status:'Active' },
    { id:6, name:'Principles of Management', code:'BA101', dept:2, prog:3, credits:3, type:'Theory',     status:'Active' },
    { id:7, name:'Financial Accounting',     code:'BA201', dept:2, prog:3, credits:3, type:'Theory',     status:'Active' }
  ],
  
  students: [
    { id:1, name:'Ali Hassan',   roll:'CS-2022-001', email:'ali@edu.pk',    dept:1, prog:1, sess:2, sem:5, cgpa:3.5, status:'Active',   dob:'2002-05-15', phone:'0300-1234567' },
    { id:2, name:'Sara Khan',    roll:'CS-2022-002', email:'sara@edu.pk',   dept:1, prog:1, sess:2, sem:5, cgpa:3.8, status:'Active',   dob:'2002-08-20', phone:'0301-2345678' },
    { id:3, name:'Umar Ahmed',   roll:'CS-2022-003', email:'umar@edu.pk',   dept:1, prog:1, sess:2, sem:5, cgpa:2.9, status:'Active',   dob:'2001-12-10', phone:'0302-3456789' },
    { id:4, name:'Fatima Malik', roll:'BA-2022-001', email:'fatima@edu.pk', dept:2, prog:3, sess:2, sem:5, cgpa:3.2, status:'Active',   dob:'2002-03-25', phone:'0303-4567890' }
  ],
  
  marks: [
    { id:1, sid:1, subid:1, sessid:2, mid:40, fin:65, asgn:18, lab:0 },
    { id:2, sid:1, subid:2, sessid:2, mid:35, fin:58, asgn:16, lab:0 },
    { id:3, sid:1, subid:3, sessid:2, mid:42, fin:70, asgn:17, lab:22 },
    { id:4, sid:2, subid:1, sessid:2, mid:45, fin:75, asgn:19, lab:0 },
    { id:5, sid:2, subid:2, sessid:2, mid:40, fin:68, asgn:18, lab:0 }
  ],
  
  admins: [
    { id:1, name:'Bisma Admin',     user:'bisma',   email:'bisma@edu.pk', role:'Super Admin',      status:'Active' },
    { id:2, name:'Exam Controller', user:'examctl', email:'exam@edu.pk',  role:'Exam Controller',  status:'Active' }
  ]
};

/* Auto-compute grades on startup */
DB.marks.forEach(m => computeMark(m));

function computeMark(m) {
  const sub = DB.subjects.find(s => s.id === m.subid);
  m.total = m.mid + m.fin + m.asgn + m.lab;
  const max = sub && sub.type === 'Lab+Theory' ? 155 : 130;
  m.grade = calcGrade((m.total / max) * 100);
  m.gpa   = gradeToGPA(m.grade);
}

/* ID counters */
const NID = { depts:5, progs:6, sessions:4, subjects:8, students:5, marks:6, admins:3 };

/* ==========================================================================
   GRADE HELPERS
   ========================================================================== */

function calcGrade(pct) {
  if (pct >= 90) return 'A+';
  if (pct >= 85) return 'A';
  if (pct >= 80) return 'A-';
  if (pct >= 75) return 'B+';
  if (pct >= 70) return 'B';
  if (pct >= 65) return 'B-';
  if (pct >= 60) return 'C+';
  if (pct >= 55) return 'C';
  if (pct >= 50) return 'D';
  return 'F';
}

function gradeToGPA(g) {
  const map = {
    'A+':4.0, 'A':4.0, 'A-':3.7,
    'B+':3.3, 'B':3.0, 'B-':2.7,
    'C+':2.3, 'C':2.0,
    'D':1.0,
    'F':0.0
  };
  return map[g] || 0;
}

function gradeClass(g) {
  if (['A+','A','A-'].includes(g)) return 'g-a';
  if (['B+','B','B-'].includes(g)) return 'g-b';
  if (['C+','C'].includes(g))      return 'g-c';
  if (g === 'D')                   return 'g-d';
  return 'g-f';
}

/* ==========================================================================
   DOM HELPERS
   ========================================================================== */

const $ = id => document.getElementById(id);
const gv = id => { const e = $(id); return e ? e.value : ''; };
const gt = id => { const e = $(id); return e ? e.value.trim() : ''; };

/* ==========================================================================
   PAGE NAVIGATION
   ========================================================================== */

function goto(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  $(pageId).classList.add('active');
  window.scrollTo(0, 0);
}

/* ==========================================================================
   AUTHENTICATION
   ========================================================================== */

function adminLogin() {
  const username = gv('au');
  const password = gv('ap');
  
  if (username === 'bisma' && password === 'admin123') {
    goto('page-admin');
    loadSection('overview');
    toast('Welcome back, Bisma!', 'success');
  } else {
    toast('Invalid username or password', 'error');
  }
}

function studentLogin() {
  const roll = gv('sr');
  const password = gv('sp');
  
  if (roll === 'CS-2022-001' && password === 'student123') {
    goto('page-student');
    stuTab('results');
    toast('Welcome, Ali Hassan!', 'success');
  } else {
    toast('Invalid roll number or password', 'error');
  }
}

function logout() {
  goto('ph');
  toast('Logged out successfully', 'info');
}

/* ==========================================================================
   ADMIN SECTION LOADER
   ========================================================================== */

let currentSection = 'overview';

const SECTION_META = {
  overview: { title:'Dashboard', sub:'Welcome back, Bisma', btn:false },
  depts:    { title:'Departments', sub:'Manage academic departments', btn:true, label:'+ Add Department' },
  progs:    { title:'Programs', sub:'Manage academic programs', btn:true, label:'+ Add Program' },
  sessions: { title:'Sessions', sub:'Manage academic sessions', btn:true, label:'+ Add Session' },
  subjects: { title:'Subjects', sub:'Manage course subjects', btn:true, label:'+ Add Subject' },
  students: { title:'Students', sub:'Manage enrolled students', btn:true, label:'+ Add Student' },
  marks:    { title:'Enter Marks', sub:'Record and calculate student marks', btn:false },
  results:  { title:'Results', sub:'View and generate result sheets', btn:false },
  admins:   { title:'Admins', sub:'Manage system administrators', btn:true, label:'+ Add Admin' }
};

function loadSection(s) {
  currentSection = s;
  const meta = SECTION_META[s];

  $('pgTitle').textContent = meta.title;
  $('pgSub').textContent = meta.sub;

  const addBtn = $('addBtn');
  if (meta.btn) {
    addBtn.style.display = 'inline-flex';
    addBtn.textContent = meta.label;
  } else {
    addBtn.style.display = 'none';
  }

  /* Sidebar highlight */
  document.querySelectorAll('.ni').forEach(n => n.classList.remove('active'));
  document.querySelectorAll('.ni').forEach(n => {
    const txt = n.textContent.toLowerCase();
    const key = s.toLowerCase();
    if (
      (s === 'overview' && txt.includes('dashboard')) ||
      (s !== 'overview' && txt.includes(key.replace('depts','department').replace('progs','program')))
    ) n.classList.add('active');
  });

  /* Render section */
  const renderers = {
    overview: renderOverview,
    depts: renderDepts,
    progs: renderProgs,
    sessions: renderSessions,
    subjects: renderSubjects,
    students: renderStudents,
    marks: renderMarks,
    results: renderResults,
    admins: renderAdmins
  };
  
  $('AC').innerHTML = (renderers[s] || renderOverview)();
}

function trigAdd() {
  const actions = {
    depts: openAddDept,
    progs: openAddProg,
    sessions: openAddSession,
    subjects: openAddSubject,
    students: openAddStudent,
    admins: openAddAdmin
  };
  
  if (actions[currentSection]) {
    actions[currentSection]();
  }
}

/* ==========================================================================
   OVERVIEW DASHBOARD
   ========================================================================== */

function renderOverview() {
  const act = DB.sessions.find(s => s.status === 'Active');
  
  return `
    <div class="sgrid">
      <div class="sc">
        <div class="si si-pu">👥</div>
        <div class="sv">${DB.students.length}</div>
        <div class="sl">Total Students</div>
      </div>
      <div class="sc">
        <div class="si si-cy">🏛️</div>
        <div class="sv">${DB.depts.length}</div>
        <div class="sl">Departments</div>
      </div>
      <div class="sc">
        <div class="si si-gn">📚</div>
        <div class="sv">${DB.subjects.length}</div>
        <div class="sl">Subjects</div>
      </div>
      <div class="sc">
        <div class="si si-pk">🎓</div>
        <div class="sv">${DB.progs.length}</div>
        <div class="sl">Programs</div>
      </div>
      <div class="sc">
        <div class="si si-or">✏️</div>
        <div class="sv">${DB.marks.length}</div>
        <div class="sl">Mark Records</div>
      </div>
      <div class="sc">
        <div class="si si-bl">📅</div>
        <div class="sv" style="font-size:1rem;padding-top:.5rem;">${act ? act.name : 'None'}</div>
        <div class="sl">Active Session</div>
      </div>
    </div>
    
    <div class="ovg">
      <div class="ract">
        <h3>Recent Activity</h3>
        <div class="ai">
          <div class="adot"></div>
          <div>
            <div class="atxt">Marks entered for Ali Hassan - CS101</div>
            <div class="atime">2 hours ago</div>
          </div>
        </div>
        <div class="ai">
          <div class="adot"></div>
          <div>
            <div class="atxt">New student Sara Khan enrolled in BSCS</div>
            <div class="atime">5 hours ago</div>
          </div>
        </div>
        <div class="ai">
          <div class="adot"></div>
          <div>
            <div class="atxt">Session Spring 2025 created</div>
            <div class="atime">Yesterday</div>
          </div>
        </div>
        <div class="ai">
          <div class="adot"></div>
          <div>
            <div class="atxt">Subject Database Systems added</div>
            <div class="atime">2 days ago</div>
          </div>
        </div>
        <div class="ai">
          <div class="adot"></div>
          <div>
            <div class="atxt">Grade calculation completed for Fall 2024</div>
            <div class="atime">3 days ago</div>
          </div>
        </div>
      </div>
      
      <div class="ql">
        <h3>Quick Actions</h3>
        <div class="qli" onclick="loadSection('depts')">
          <div class="q-ico">🏛️</div>
          <span>Manage Departments</span>
        </div>
        <div class="qli" onclick="loadSection('students')">
          <div class="q-ico">👥</div>
          <span>Add Student</span>
        </div>
        <div class="qli" onclick="loadSection('marks')">
          <div class="q-ico">✏️</div>
          <span>Enter Marks</span>
        </div>
        <div class="qli" onclick="loadSection('results')">
          <div class="q-ico">📋</div>
          <span>View Results</span>
        </div>
        <div class="qli" onclick="loadSection('sessions')">
          <div class="q-ico">📅</div>
          <span>Manage Sessions</span>
        </div>
        <div class="qli" onclick="loadSection('subjects')">
          <div class="q-ico">📚</div>
          <span>Add Subject</span>
        </div>
      </div>
    </div>
  `;
}

/* ==========================================================================
   DEPARTMENTS CRUD
   ========================================================================== */

function renderDepts(filter = '') {
  const rows = DB.depts.filter(d => !filter || d.name.toLowerCase().includes(filter) || d.code.toLowerCase().includes(filter));
  
  const tbody = rows.length ? rows.map(d => `
    <tr>
      <td><strong>${d.name}</strong></td>
      <td><span class="badge b-pu">${d.code}</span></td>
      <td>${d.hod || '—'}</td>
      <td>${d.progs}</td>
      <td><span class="badge ${d.status === 'Active' ? 'b-gn' : 'b-er'}">${d.status}</span></td>
      <td>
        <div class="abtns">
          <button class="bico b-edit" title="Edit" onclick="openEditDept(${d.id})">✏️</button>
          <button class="bico b-del" title="Delete" onclick="confirmDelete('Department', ${d.id}, 'dept')">🗑️</button>
        </div>
      </td>
    </tr>
  `).join('') : `
    <tr>
      <td colspan="6">
        <div class="empty">
          <div class="ei">🏛️</div>
          <h3>No departments found</h3>
          <p>Click "+ Add Department" to create one</p>
        </div>
      </td>
    </tr>
  `;

  return `
    <div class="tc">
      <div class="th">
        <span class="ttl">All Departments <span class="badge b-pu">${rows.length}</span></span>
        <div class="tctrl">
          <div class="search-box">
            🔍 <input placeholder="Search departments..." oninput="$('AC').innerHTML = renderDepts(this.value.toLowerCase())">
          </div>
        </div>
      </div>
      <div class="table-responsive">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Code</th>
              <th>HOD</th>
              <th>Programs</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>${tbody}</tbody>
        </table>
      </div>
    </div>
  `;
}

function openAddDept() {
  openModal('Add Department', `
    <div class="fg">
      <label>Department Name *</label>
      <input id="f_dn" placeholder="e.g. Computer Science">
    </div>
    <div class="fgrid">
      <div class="fg">
        <label>Code *</label>
        <input id="f_dc" placeholder="e.g. CS" style="text-transform:uppercase">
      </div>
      <div class="fg">
        <label>Status</label>
        <select id="f_dst">
          <option>Active</option>
          <option>Inactive</option>
        </select>
      </div>
    </div>
    <div class="fg">
      <label>Head of Department</label>
      <input id="f_dh" placeholder="Dr. Full Name">
    </div>
  `, saveNewDept);
}

function saveNewDept() {
  const name = gt('f_dn');
  const code = gt('f_dc').toUpperCase();
  const hod = gt('f_dh');
  const status = gv('f_dst');
  
  if (!name || !code) {
    toast('Department Name and Code are required', 'error');
    return;
  }
  
  if (DB.depts.find(d => d.code === code)) {
    toast('A department with this code already exists', 'error');
    return;
  }
  
  DB.depts.push({ 
    id: NID.depts++, 
    name, 
    code, 
    hod, 
    status, 
    progs: 0 
  });
  
  closeModal();
  loadSection('depts');
  toast('Department added successfully!', 'success');
}

function openEditDept(id) {
  const d = DB.depts.find(x => x.id === id);
  if (!d) return;
  
  openModal('Edit Department', `
    <div class="fg">
      <label>Department Name *</label>
      <input id="f_dn" value="${d.name}">
    </div>
    <div class="fgrid">
      <div class="fg">
        <label>Code *</label>
        <input id="f_dc" value="${d.code}">
      </div>
      <div class="fg">
        <label>Status</label>
        <select id="f_dst">
          <option ${d.status==='Active'?'selected':''}>Active</option>
          <option ${d.status==='Inactive'?'selected':''}>Inactive</option>
        </select>
      </div>
    </div>
    <div class="fg">
      <label>Head of Department</label>
      <input id="f_dh" value="${d.hod || ''}">
    </div>
  `, () => {
    d.name = gt('f_dn') || d.name;
    d.code = gt('f_dc').toUpperCase() || d.code;
    d.hod = gt('f_dh');
    d.status = gv('f_dst');
    closeModal();
    loadSection('depts');
    toast('Department updated!', 'success');
  });
}

function deleteDept(id) {
  DB.depts = DB.depts.filter(x => x.id !== id);
  loadSection('depts');
  toast('Department deleted', 'info');
}

/* ==========================================================================
   PROGRAMS CRUD
   ========================================================================== */

function renderProgs(filter = '') {
  const rows = DB.progs.filter(p => !filter || p.name.toLowerCase().includes(filter) || p.code.toLowerCase().includes(filter));
  
  const tbody = rows.length ? rows.map(p => {
    const dept = DB.depts.find(d => d.id === p.dept);
    return `<tr>
      <td><strong>${p.name}</strong></td>
      <td><span class="badge b-cy">${p.code}</span></td>
      <td>${dept ? dept.name : '—'}</td>
      <td>${p.dur}</td>
      <td>${p.sems}</td>
      <td><span class="badge ${p.status==='Active'?'b-gn':'b-er'}">${p.status}</span></td>
      <td>
        <div class="abtns">
          <button class="bico b-edit" onclick="openEditProg(${p.id})">✏️</button>
          <button class="bico b-del" onclick="confirmDelete('Program', ${p.id}, 'prog')">🗑️</button>
        </div>
      </td>
    </tr>`;
  }).join('') : `
    <tr>
      <td colspan="7">
        <div class="empty">
          <div class="ei">🎓</div>
          <h3>No programs found</h3>
          <p>Click "+ Add Program" to create one</p>
        </div>
      </td>
    </tr>
  `;

  return `
    <div class="tc">
      <div class="th">
        <span class="ttl">Programs <span class="badge b-cy">${rows.length}</span></span>
        <div class="tctrl">
          <div class="search-box">
            🔍 <input placeholder="Search programs..." oninput="$('AC').innerHTML = renderProgs(this.value.toLowerCase())">
          </div>
        </div>
      </div>
      <div class="table-responsive">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Code</th>
              <th>Department</th>
              <th>Duration</th>
              <th>Semesters</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>${tbody}</tbody>
        </table>
      </div>
    </div>
  `;
}

function deptOptions(selId = 0) {
  return DB.depts.map(d => `<option value="${d.id}" ${d.id === selId ? 'selected' : ''}>${d.name}</option>`).join('');
}

function openAddProg() {
  openModal('Add Program', `
    <div class="fg">
      <label>Program Name *</label>
      <input id="f_pn" placeholder="e.g. BS Computer Science">
    </div>
    <div class="fgrid">
      <div class="fg">
        <label>Code *</label>
        <input id="f_pc" placeholder="BSCS">
      </div>
      <div class="fg">
        <label>Department *</label>
        <select id="f_pd">${deptOptions()}</select>
      </div>
    </div>
    <div class="fgrid">
      <div class="fg">
        <label>Duration</label>
        <input id="f_pdur" placeholder="4 Years">
      </div>
      <div class="fg">
        <label>Total Semesters</label>
        <input id="f_psem" type="number" min="1" max="12" placeholder="8">
      </div>
    </div>
    <div class="fg">
      <label>Status</label>
      <select id="f_pst">
        <option>Active</option>
        <option>Inactive</option>
      </select>
    </div>
  `, () => {
    const name = gt('f_pn');
    const code = gt('f_pc').toUpperCase();
    
    if (!name || !code) {
      toast('Name and Code are required', 'error');
      return;
    }
    
    DB.progs.push({ 
      id: NID.progs++, 
      name, 
      code, 
      dept: parseInt(gv('f_pd')), 
      dur: gt('f_pdur') || '4 Years', 
      sems: parseInt(gv('f_psem')) || 8, 
      status: gv('f_pst') 
    });
    
    closeModal();
    loadSection('progs');
    toast('Program added!', 'success');
  });
}

function openEditProg(id) {
  const p = DB.progs.find(x => x.id === id);
  if (!p) return;
  
  openModal('Edit Program', `
    <div class="fg">
      <label>Program Name *</label>
      <input id="f_pn" value="${p.name}">
    </div>
    <div class="fgrid">
      <div class="fg">
        <label>Code *</label>
        <input id="f_pc" value="${p.code}">
      </div>
      <div class="fg">
        <label>Department</label>
        <select id="f_pd">${deptOptions(p.dept)}</select>
      </div>
    </div>
    <div class="fgrid">
      <div class="fg">
        <label>Duration</label>
        <input id="f_pdur" value="${p.dur}">
      </div>
      <div class="fg">
        <label>Semesters</label>
        <input id="f_psem" type="number" value="${p.sems}">
      </div>
    </div>
    <div class="fg">
      <label>Status</label>
      <select id="f_pst">
        <option ${p.status==='Active'?'selected':''}>Active</option>
        <option ${p.status==='Inactive'?'selected':''}>Inactive</option>
      </select>
    </div>
  `, () => {
    p.name = gt('f_pn') || p.name;
    p.code = gt('f_pc').toUpperCase() || p.code;
    p.dept = parseInt(gv('f_pd'));
    p.dur = gt('f_pdur') || p.dur;
    p.sems = parseInt(gv('f_psem')) || p.sems;
    p.status = gv('f_pst');
    closeModal();
    loadSection('progs');
    toast('Program updated!', 'success');
  });
}

function deleteProg(id) {
  DB.progs = DB.progs.filter(x => x.id !== id);
  loadSection('progs');
  toast('Program deleted', 'info');
}

/* ==========================================================================
   SESSIONS CRUD
   ========================================================================== */

function renderSessions() {
  const statusColor = { Active:'b-gn', Completed:'b-bl', Upcoming:'b-or' };
  
  const tbody = DB.sessions.map(s => `
    <tr>
      <td><strong>${s.name}</strong></td>
      <td>${s.sem}</td>
      <td>${s.yr}</td>
      <td>${s.start}</td>
      <td>${s.end}</td>
      <td><span class="badge ${statusColor[s.status]||'b-pu'}">${s.status}</span></td>
      <td>
        <div class="abtns">
          <button class="bico b-edit" onclick="openEditSession(${s.id})">✏️</button>
          <button class="bico b-del" onclick="confirmDelete('Session', ${s.id}, 'session')">🗑️</button>
        </div>
      </td>
    </tr>
  `).join('');

  return `
    <div class="tc">
      <div class="th">
        <span class="ttl">Academic Sessions <span class="badge b-or">${DB.sessions.length}</span></span>
      </div>
      <div class="table-responsive">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Semester</th>
              <th>Year</th>
              <th>Start</th>
              <th>End</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>${tbody || `<tr><td colspan="7"><div class="empty"><div class="ei">📅</div><h3>No sessions yet</h3></div></td></tr>`}</tbody>
        </table>
      </div>
    </div>
  `;
}

function openAddSession() {
  openModal('Add Session', `
    <div class="fg">
      <label>Session Name *</label>
      <input id="f_sn" placeholder="e.g. Fall 2025">
    </div>
    <div class="fgrid">
      <div class="fg">
        <label>Semester</label>
        <select id="f_ssem">
          <option>Fall</option>
          <option>Spring</option>
          <option>Summer</option>
        </select>
      </div>
      <div class="fg">
        <label>Year *</label>
        <input id="f_syr" placeholder="2025">
      </div>
    </div>
    <div class="fgrid">
      <div class="fg">
        <label>Start Date</label>
        <input id="f_sst" type="date">
      </div>
      <div class="fg">
        <label>End Date</label>
        <input id="f_sen" type="date">
      </div>
    </div>
    <div class="fg">
      <label>Status</label>
      <select id="f_sstatus">
        <option>Upcoming</option>
        <option>Active</option>
        <option>Completed</option>
      </select>
    </div>
  `, () => {
    const name = gt('f_sn');
    const yr = gt('f_syr');
    
    if (!name || !yr) {
      toast('Name and Year are required', 'error');
      return;
    }
    
    DB.sessions.push({ 
      id: NID.sessions++, 
      name, 
      sem: gv('f_ssem'), 
      yr, 
      start: gv('f_sst'), 
      end: gv('f_sen'), 
      status: gv('f_sstatus') 
    });
    
    closeModal();
    loadSection('sessions');
    toast('Session added!', 'success');
  });
}

function openEditSession(id) {
  const s = DB.sessions.find(x => x.id === id);
  if (!s) return;
  
  openModal('Edit Session', `
    <div class="fg">
      <label>Session Name *</label>
      <input id="f_sn" value="${s.name}">
    </div>
    <div class="fgrid">
      <div class="fg">
        <label>Semester</label>
        <select id="f_ssem">
          <option ${s.sem==='Fall'?'selected':''}>Fall</option>
          <option ${s.sem==='Spring'?'selected':''}>Spring</option>
          <option ${s.sem==='Summer'?'selected':''}>Summer</option>
        </select>
      </div>
      <div class="fg">
        <label>Year</label>
        <input id="f_syr" value="${s.yr}">
      </div>
    </div>
    <div class="fgrid">
      <div class="fg">
        <label>Start Date</label>
        <input id="f_sst" type="date" value="${s.start}">
      </div>
      <div class="fg">
        <label>End Date</label>
        <input id="f_sen" type="date" value="${s.end}">
      </div>
    </div>
    <div class="fg">
      <label>Status</label>
      <select id="f_sstatus">
        <option ${s.status==='Upcoming'?'selected':''}>Upcoming</option>
        <option ${s.status==='Active'?'selected':''}>Active</option>
        <option ${s.status==='Completed'?'selected':''}>Completed</option>
      </select>
    </div>
  `, () => {
    s.name = gt('f_sn') || s.name;
    s.sem = gv('f_ssem');
    s.yr = gt('f_syr') || s.yr;
    s.start = gv('f_sst');
    s.end = gv('f_sen');
    s.status = gv('f_sstatus');
    closeModal();
    loadSection('sessions');
    toast('Session updated!', 'success');
  });
}

function deleteSession(id) {
  DB.sessions = DB.sessions.filter(x => x.id !== id);
  loadSection('sessions');
  toast('Session deleted', 'info');
}

/* ==========================================================================
   SUBJECTS CRUD
   ========================================================================== */

function renderSubjects(filter = '') {
  const rows = DB.subjects.filter(s => !filter || s.name.toLowerCase().includes(filter) || s.code.toLowerCase().includes(filter));
  
  const tbody = rows.length ? rows.map(s => {
    const d = DB.depts.find(x => x.id === s.dept);
    const p = DB.progs.find(x => x.id === s.prog);
    return `<tr>
      <td><strong>${s.name}</strong></td>
      <td><span class="badge b-pu">${s.code}</span></td>
      <td>${d ? d.name : '—'}</td>
      <td>${p ? p.name : '—'}</td>
      <td>${s.credits}</td>
      <td><span class="badge b-cy">${s.type}</span></td>
      <td><span class="badge ${s.status==='Active'?'b-gn':'b-er'}">${s.status}</span></td>
      <td>
        <div class="abtns">
          <button class="bico b-edit" onclick="openEditSubject(${s.id})">✏️</button>
          <button class="bico b-del" onclick="confirmDelete('Subject', ${s.id}, 'subject')">🗑️</button>
        </div>
      </td>
    </tr>`;
  }).join('') : `
    <tr>
      <td colspan="8">
        <div class="empty">
          <div class="ei">📚</div>
          <h3>No subjects found</h3>
          <p>Click "+ Add Subject" to create one</p>
        </div>
      </td>
    </tr>
  `;

  return `
    <div class="tc">
      <div class="th">
        <span class="ttl">Subjects <span class="badge b-pu">${rows.length}</span></span>
        <div class="tctrl">
          <div class="search-box">
            🔍 <input placeholder="Search subjects..." oninput="$('AC').innerHTML = renderSubjects(this.value.toLowerCase())">
          </div>
        </div>
      </div>
      <div class="table-responsive">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Code</th>
              <th>Department</th>
              <th>Program</th>
              <th>Credits</th>
              <th>Type</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>${tbody}</tbody>
        </table>
      </div>
    </div>
  `;
}

function progOptions(selId = 0) {
  return DB.progs.map(p => `<option value="${p.id}" ${p.id === selId ? 'selected' : ''}>${p.name}</option>`).join('');
}

function openAddSubject() {
  openModal('Add Subject', `
    <div class="fg">
      <label>Subject Name *</label>
      <input id="f_subn" placeholder="e.g. Data Structures">
    </div>
    <div class="fgrid">
      <div class="fg">
        <label>Code *</label>
        <input id="f_subc" placeholder="CS201">
      </div>
      <div class="fg">
        <label>Credit Hours</label>
        <input id="f_subcr" type="number" min="1" max="6" placeholder="3">
      </div>
    </div>
    <div class="fg">
      <label>Department *</label>
      <select id="f_subd">${deptOptions()}</select>
    </div>
    <div class="fg">
      <label>Program *</label>
      <select id="f_subp">${progOptions()}</select>
    </div>
    <div class="fgrid">
      <div class="fg">
        <label>Type</label>
        <select id="f_subt">
          <option>Theory</option>
          <option>Lab</option>
          <option>Lab+Theory</option>
        </select>
      </div>
      <div class="fg">
        <label>Status</label>
        <select id="f_subst">
          <option>Active</option>
          <option>Inactive</option>
        </select>
      </div>
    </div>
  `, () => {
    const name = gt('f_subn');
    const code = gt('f_subc').toUpperCase();
    
    if (!name || !code) {
      toast('Name and Code are required', 'error');
      return;
    }
    
    DB.subjects.push({ 
      id: NID.subjects++, 
      name, 
      code, 
      dept: parseInt(gv('f_subd')), 
      prog: parseInt(gv('f_subp')), 
      credits: parseInt(gv('f_subcr')) || 3, 
      type: gv('f_subt'), 
      status: gv('f_subst') 
    });
    
    closeModal();
    loadSection('subjects');
    toast('Subject added!', 'success');
  });
}

function openEditSubject(id) {
  const s = DB.subjects.find(x => x.id === id);
  if (!s) return;
  
  openModal('Edit Subject', `
    <div class="fg">
      <label>Subject Name *</label>
      <input id="f_subn" value="${s.name}">
    </div>
    <div class="fgrid">
      <div class="fg">
        <label>Code *</label>
        <input id="f_subc" value="${s.code}">
      </div>
      <div class="fg">
        <label>Credits</label>
        <input id="f_subcr" type="number" value="${s.credits}">
      </div>
    </div>
    <div class="fg">
      <label>Department</label>
      <select id="f_subd">${deptOptions(s.dept)}</select>
    </div>
    <div class="fg">
      <label>Program</label>
      <select id="f_subp">${progOptions(s.prog)}</select>
    </div>
    <div class="fgrid">
      <div class="fg">
        <label>Type</label>
        <select id="f_subt">
          <option ${s.type==='Theory'?'selected':''}>Theory</option>
          <option ${s.type==='Lab'?'selected':''}>Lab</option>
          <option ${s.type==='Lab+Theory'?'selected':''}>Lab+Theory</option>
        </select>
      </div>
      <div class="fg">
        <label>Status</label>
        <select id="f_subst">
          <option ${s.status==='Active'?'selected':''}>Active</option>
          <option ${s.status==='Inactive'?'selected':''}>Inactive</option>
        </select>
      </div>
    </div>
  `, () => {
    s.name = gt('f_subn') || s.name;
    s.code = gt('f_subc').toUpperCase() || s.code;
    s.dept = parseInt(gv('f_subd'));
    s.prog = parseInt(gv('f_subp'));
    s.credits = parseInt(gv('f_subcr')) || s.credits;
    s.type = gv('f_subt');
    s.status = gv('f_subst');
    closeModal();
    loadSection('subjects');
    toast('Subject updated!', 'success');
  });
}

function deleteSubject(id) {
  DB.subjects = DB.subjects.filter(x => x.id !== id);
  loadSection('subjects');
  toast('Subject deleted', 'info');
}

/* ==========================================================================
   STUDENTS CRUD
   ========================================================================== */

function renderStudents(filter = '') {
  const rows = DB.students.filter(s => !filter || s.name.toLowerCase().includes(filter) || s.roll.toLowerCase().includes(filter));
  
  const tbody = rows.length ? rows.map(s => {
    const d = DB.depts.find(x => x.id === s.dept);
    const p = DB.progs.find(x => x.id === s.prog);
    return `<tr>
      <td>
        <div style="display:flex;align-items:center;gap:.6rem;">
          <div class="ava" style="width:30px;height:30px;font-size:.75rem;">${s.name[0]}</div>
          <div>
            <div style="font-weight:600;">${s.name}</div>
            <div style="font-size:.73rem;color:var(--text-muted);">${s.email}</div>
          </div>
        </div>
      </td>
      <td><span class="badge b-pu">${s.roll}</span></td>
      <td>${d ? d.name : '—'}</td>
      <td>${p ? p.code : '—'}</td>
      <td>Sem ${s.sem}</td>
      <td><span class="badge ${s.cgpa>=3.5?'b-gn':s.cgpa>=2.5?'b-bl':'b-or'}">${s.cgpa.toFixed(2)}</span></td>
      <td><span class="badge ${s.status==='Active'?'b-gn':'b-er'}">${s.status}</span></td>
      <td>
        <div class="abtns">
          <button class="bico b-view" title="View Profile" onclick="viewStudent(${s.id})">👁️</button>
          <button class="bico b-edit" title="Edit" onclick="openEditStudent(${s.id})">✏️</button>
          <button class="bico b-del" title="Delete" onclick="confirmDelete('Student', ${s.id}, 'student')">🗑️</button>
        </div>
      </td>
    </tr>`;
  }).join('') : `
    <tr>
      <td colspan="8">
        <div class="empty">
          <div class="ei">👥</div>
          <h3>No students found</h3>
          <p>Click "+ Add Student" to enroll one</p>
        </div>
      </td>
    </tr>
  `;

  return `
    <div class="tc">
      <div class="th">
        <span class="ttl">Students <span class="badge b-gn">${rows.length}</span></span>
        <div class="tctrl">
          <div class="search-box">
            🔍 <input placeholder="Search students..." oninput="$('AC').innerHTML = renderStudents(this.value.toLowerCase())">
          </div>
        </div>
      </div>
      <div class="table-responsive">
        <table>
          <thead>
            <tr>
              <th>Student</th>
              <th>Roll No</th>
              <th>Department</th>
              <th>Program</th>
              <th>Semester</th>
              <th>CGPA</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>${tbody}</tbody>
        </table>
      </div>
    </div>
  `;
}

function sessOptions(selId = 0) {
  return DB.sessions.map(s => `<option value="${s.id}" ${s.id === selId ? 'selected' : ''}>${s.name}</option>`).join('');
}

function openAddStudent() {
  openModal('Add Student', `
    <div class="fgrid">
      <div class="fg">
        <label>Full Name *</label>
        <input id="f_stn" placeholder="Full Name">
      </div>
      <div class="fg">
        <label>Roll Number *</label>
        <input id="f_str" placeholder="CS-2024-001">
      </div>
    </div>
    <div class="fg">
      <label>Email *</label>
      <input id="f_ste" type="email" placeholder="student@edu.pk">
    </div>
    <div class="fgrid">
      <div class="fg">
        <label>Phone</label>
        <input id="f_stp" placeholder="0300-0000000">
      </div>
      <div class="fg">
        <label>Date of Birth</label>
        <input id="f_std" type="date">
      </div>
    </div>
    <div class="fg">
      <label>Department *</label>
      <select id="f_stdt">${deptOptions()}</select>
    </div>
    <div class="fg">
      <label>Program *</label>
      <select id="f_stpr">${progOptions()}</select>
    </div>
    <div class="fgrid">
      <div class="fg">
        <label>Session</label>
        <select id="f_stse">${sessOptions()}</select>
      </div>
      <div class="fg">
        <label>Current Semester</label>
        <input id="f_stsem" type="number" min="1" max="8" placeholder="1" value="1">
      </div>
    </div>
  `, () => {
    const name = gt('f_stn');
    const roll = gt('f_str');
    const email = gt('f_ste');
    
    if (!name || !roll || !email) {
      toast('Name, Roll No, and Email are required', 'error');
      return;
    }
    
    if (DB.students.find(s => s.roll === roll)) {
      toast('A student with this Roll No already exists', 'error');
      return;
    }
    
    DB.students.push({ 
      id: NID.students++, 
      name, 
      roll, 
      email, 
      phone: gt('f_stp'), 
      dob: gv('f_std'), 
      dept: parseInt(gv('f_stdt')), 
      prog: parseInt(gv('f_stpr')), 
      sess: parseInt(gv('f_stse')), 
      sem: parseInt(gv('f_stsem')) || 1, 
      cgpa: 0.00, 
      status: 'Active' 
    });
    
    closeModal();
    loadSection('students');
    toast('Student enrolled successfully!', 'success');
  });
}

function openEditStudent(id) {
  const s = DB.students.find(x => x.id === id);
  if (!s) return;
  
  openModal('Edit Student', `
    <div class="fgrid">
      <div class="fg">
        <label>Full Name *</label>
        <input id="f_stn" value="${s.name}">
      </div>
      <div class="fg">
        <label>Roll No *</label>
        <input id="f_str" value="${s.roll}">
      </div>
    </div>
    <div class="fg">
      <label>Email *</label>
      <input id="f_ste" value="${s.email}">
    </div>
    <div class="fgrid">
      <div class="fg">
        <label>Phone</label>
        <input id="f_stp" value="${s.phone||''}">
      </div>
      <div class="fg">
        <label>Date of Birth</label>
        <input id="f_std" type="date" value="${s.dob||''}">
      </div>
    </div>
    <div class="fg">
      <label>Department</label>
      <select id="f_stdt">${deptOptions(s.dept)}</select>
    </div>
    <div class="fg">
      <label>Program</label>
      <select id="f_stpr">${progOptions(s.prog)}</select>
    </div>
    <div class="fgrid">
      <div class="fg">
        <label>Session</label>
        <select id="f_stse">${sessOptions(s.sess)}</select>
      </div>
      <div class="fg">
        <label>Semester</label>
        <input id="f_stsem" type="number" min="1" max="8" value="${s.sem}">
      </div>
    </div>
    <div class="fg">
      <label>Status</label>
      <select id="f_stst">
        <option ${s.status==='Active'?'selected':''}>Active</option>
        <option ${s.status==='Inactive'?'selected':''}>Inactive</option>
        <option ${s.status==='Graduated'?'selected':''}>Graduated</option>
      </select>
    </div>
  `, () => {
    s.name = gt('f_stn') || s.name;
    s.roll = gt('f_str') || s.roll;
    s.email = gt('f_ste') || s.email;
    s.phone = gt('f_stp');
    s.dob = gv('f_std');
    s.dept = parseInt(gv('f_stdt'));
    s.prog = parseInt(gv('f_stpr'));
    s.sess = parseInt(gv('f_stse'));
    s.sem = parseInt(gv('f_stsem')) || s.sem;
    s.status = gv('f_stst');
    closeModal();
    loadSection('students');
    toast('Student updated!', 'success');
  });
}

function viewStudent(id) {
  const s = DB.students.find(x => x.id === id);
  const d = DB.depts.find(x => x.id === s.dept);
  const p = DB.progs.find(x => x.id === s.prog);
  const sm = DB.marks.filter(m => m.sid === s.id);
  
  const mRows = sm.map(m => {
    const sub = DB.subjects.find(x => x.id === m.subid);
    return `<tr>
      <td>${sub ? sub.name : '—'}</td>
      <td>${m.mid}</td>
      <td>${m.fin}</td>
      <td>${m.asgn}</td>
      <td>${m.total}</td>
      <td class="${gradeClass(m.grade)}">${m.grade}</td>
    </tr>`;
  }).join('') || '<tr><td colspan="6" style="text-align:center;padding:1.5rem;">No marks entered yet</td></tr>';

  openModal(`Profile — ${s.name}`, `
    <div style="display:flex;align-items:center;gap:1rem;margin-bottom:1.1rem;padding-bottom:1.1rem;border-bottom:1px solid var(--border-light);">
      <div class="ava" style="width:48px;height:48px;font-size:1.25rem;">${s.name[0]}</div>
      <div>
        <div style="font-weight:700;font-size:1rem;">${s.name}</div>
        <div style="font-size:.78rem;color:var(--text-muted);">${s.roll} · ${s.email}</div>
        <div style="margin-top:.4rem;display:flex;gap:.4rem;flex-wrap:wrap;">
          <span class="badge b-pu">${p ? p.code : '—'}</span>
          <span class="badge b-cy">${d ? d.name : '—'}</span>
          <span class="badge ${s.status==='Active'?'b-gn':'b-er'}">${s.status}</span>
        </div>
      </div>
    </div>
    <p style="font-size:.8rem;font-weight:700;color:var(--text-tertiary);text-transform:uppercase;letter-spacing:.5px;margin-bottom:.75rem;">Marks Summary</p>
    <div class="table-responsive">
      <table>
        <thead>
          <tr>
            <th>Subject</th>
            <th>Mid</th>
            <th>Final</th>
            <th>Asgn</th>
            <th>Total</th>
            <th>Grade</th>
          </tr>
        </thead>
        <tbody>${mRows}</tbody>
      </table>
    </div>
  `, null);
}

function deleteStudent(id) {
  DB.students = DB.students.filter(x => x.id !== id);
  DB.marks = DB.marks.filter(m => m.sid !== id);
  loadSection('students');
  toast('Student deleted', 'info');
}

/* ==========================================================================
   MARKS ENTRY
   ========================================================================== */

function renderMarks() {
  const stuOpts = DB.students.map(s => `<option value="${s.id}">${s.name} (${s.roll})</option>`).join('');
  const sessOpts = DB.sessions.map(s => `<option value="${s.id}">${s.name}</option>`).join('');

  const allRows = DB.marks.map(m => {
    const st = DB.students.find(x => x.id === m.sid);
    const sub = DB.subjects.find(x => x.id === m.subid);
    const sess = DB.sessions.find(x => x.id === m.sessid);
    return `<tr>
      <td>${st ? st.name : '—'}</td>
      <td>${sub ? sub.name : '—'}</td>
      <td>${sess ? sess.name : '—'}</td>
      <td style="text-align:center;">${m.mid}</td>
      <td style="text-align:center;">${m.fin}</td>
      <td style="text-align:center;">${m.total}</td>
      <td class="${gradeClass(m.grade)}" style="text-align:center;">${m.grade}</td>
      <td>
        <div class="abtns">
          <button class="bico b-edit" title="Edit" onclick="openEditMark(${m.id})">✏️</button>
          <button class="bico b-del" title="Delete" onclick="confirmDelete('Mark Record', ${m.id}, 'mark')">🗑️</button>
        </div>
      </td>
    </tr>`;
  }).join('') || `<tr><td colspan="8"><div class="empty"><div class="ei">✏️</div><h3>No marks yet</h3></div></td></tr>`;

  return `
    <div class="marks-card">
      <div class="marks-hdr">
        <h3>Enter & Calculate Marks</h3>
        <p>Select a student and session, fill in scores, then click Save & Calculate.</p>
      </div>
      <div class="fgrid" style="margin-bottom:1.1rem;">
        <div class="fg">
          <label>Select Student</label>
          <select id="msSel" onchange="renderMarksTable()">
            ${stuOpts}
          </select>
        </div>
        <div class="fg">
          <label>Select Session</label>
          <select id="msseSel" onchange="renderMarksTable()">
            ${sessOpts}
          </select>
        </div>
      </div>
      <div id="MTA"></div>
    </div>

    <div class="tc">
      <div class="th">
        <span class="ttl">All Mark Records <span class="badge b-pu">${DB.marks.length}</span></span>
      </div>
      <div class="table-responsive">
        <table>
          <thead>
            <tr>
              <th>Student</th>
              <th>Subject</th>
              <th>Session</th>
              <th style="text-align:center;">Midterm</th>
              <th style="text-align:center;">Final</th>
              <th style="text-align:center;">Total</th>
              <th style="text-align:center;">Grade</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>${allRows}</tbody>
        </table>
      </div>
    </div>
  `;
}

function renderMarksTable() {
  const sid = parseInt(gv('msSel'));
  const sessid = parseInt(gv('msseSel'));
  const stu = DB.students.find(s => s.id === sid);
  
  if (!stu) {
    $('MTA').innerHTML = '';
    return;
  }

  const progSubs = DB.subjects.filter(s => s.prog === stu.prog);
  
  if (!progSubs.length) {
    $('MTA').innerHTML = '<p style="color:var(--text-muted);padding:.5rem 0;">No subjects assigned to this program.</p>';
    return;
  }

  const rows = progSubs.map(sub => {
    const m = DB.marks.find(x => x.sid === sid && x.subid === sub.id && x.sessid === sessid);
    const lab = sub.type === 'Lab+Theory';
    return `
      <div class="mrow">
        <div class="sn">
          ${sub.name}
          <small>${sub.code} · ${sub.credits} Credits · ${sub.type}</small>
        </div>
        <input class="mi" id="mid_${sub.id}" type="number" min="0" max="50" placeholder="0–50" value="${m ? m.mid : ''}" oninput="liveGrade(${sub.id})">
        <input class="mi" id="fin_${sub.id}" type="number" min="0" max="80" placeholder="0–80" value="${m ? m.fin : ''}" oninput="liveGrade(${sub.id})">
        <input class="mi" id="asgn_${sub.id}" type="number" min="0" max="20" placeholder="0–20" value="${m ? m.asgn : ''}" oninput="liveGrade(${sub.id})">
        ${lab
          ? `<input class="mi" id="lab_${sub.id}" type="number" min="0" max="25" placeholder="0–25" value="${m ? m.lab : ''}" oninput="liveGrade(${sub.id})">`
          : `<div style="text-align:center;color:var(--text-muted);">—</div>`}
        <div class="gcell" id="gr_${sub.id}">${m ? `<span class="${gradeClass(m.grade)}">${m.grade}</span>` : ''}</div>
      </div>
    `;
  }).join('');

  $('MTA').innerHTML = `
    <div class="marks-col-hdr">
      <span>Subject</span>
      <span>Midterm /50</span>
      <span>Final /80</span>
      <span>Assignments /20</span>
      <span>Lab /25</span>
      <span>Grade</span>
    </div>
    ${rows}
    <div style="display:flex;justify-content:flex-end;margin-top:1.1rem;">
      <button class="btn-save" onclick="saveAllMarks(${sid}, ${sessid})">Save & Calculate Grades</button>
    </div>
  `;
}

function liveGrade(subId) {
  const mid = parseFloat($('mid_' + subId)?.value) || 0;
  const fin = parseFloat($('fin_' + subId)?.value) || 0;
  const asgn = parseFloat($('asgn_' + subId)?.value) || 0;
  const lab = parseFloat($('lab_' + subId)?.value) || 0;
  const sub = DB.subjects.find(s => s.id === subId);
  const max = sub?.type === 'Lab+Theory' ? 155 : 130;
  const grade = calcGrade(((mid + fin + asgn + lab) / max) * 100);
  const el = $('gr_' + subId);
  
  if (el) {
    el.innerHTML = `<span class="${gradeClass(grade)}">${grade}</span>`;
  }
}

function saveAllMarks(sid, sessid) {
  const stu = DB.students.find(s => s.id === sid);
  const progSubs = DB.subjects.filter(s => s.prog === stu.prog);
  let totalGPA = 0, count = 0;

  progSubs.forEach(sub => {
    const mid = parseFloat($('mid_' + sub.id)?.value) || 0;
    const fin = parseFloat($('fin_' + sub.id)?.value) || 0;
    const asgn = parseFloat($('asgn_' + sub.id)?.value) || 0;
    const lab = parseFloat($('lab_' + sub.id)?.value) || 0;
    
    if (mid === 0 && fin === 0 && asgn === 0) return;

    const total = mid + fin + asgn + lab;
    const max = sub.type === 'Lab+Theory' ? 155 : 130;
    const grade = calcGrade((total / max) * 100);
    const gpa = gradeToGPA(grade);
    totalGPA += gpa;
    count++;

    const idx = DB.marks.findIndex(m => m.sid === sid && m.subid === sub.id && m.sessid === sessid);
    
    if (idx >= 0) {
      Object.assign(DB.marks[idx], { mid, fin, asgn, lab, total, grade, gpa });
    } else {
      DB.marks.push({ 
        id: NID.marks++, 
        sid, 
        subid: sub.id, 
        sessid, 
        mid, 
        fin, 
        asgn, 
        lab, 
        total, 
        grade, 
        gpa 
      });
    }
  });

  if (count > 0) {
    stu.cgpa = parseFloat((totalGPA / count).toFixed(2));
  }
  
  toast('Marks saved & grades calculated!', 'success');
  loadSection('marks');
}

function openEditMark(id) {
  const m = DB.marks.find(x => x.id === id);
  const sub = DB.subjects.find(x => x.id === m.subid);
  const st = DB.students.find(x => x.id === m.sid);
  
  if (!m) return;
  
  const isLab = sub?.type === 'Lab+Theory';

  openModal(`Edit Marks — ${st?.name || ''} · ${sub?.name || ''}`, `
    <p style="font-size:.8rem;margin-bottom:1rem;">Subject: <strong>${sub?.name||'—'}</strong> · Type: <span class="badge b-cy">${sub?.type||'—'}</span></p>
    <div class="fgrid">
      <div class="fg">
        <label>Midterm (max 50)</label>
        <input id="em_mid" type="number" min="0" max="50" value="${m.mid}">
      </div>
      <div class="fg">
        <label>Final (max 80)</label>
        <input id="em_fin" type="number" min="0" max="80" value="${m.fin}">
      </div>
    </div>
    <div class="fgrid">
      <div class="fg">
        <label>Assignments (max 20)</label>
        <input id="em_asgn" type="number" min="0" max="20" value="${m.asgn}">
      </div>
      ${isLab ? `
        <div class="fg">
          <label>Lab (max 25)</label>
          <input id="em_lab" type="number" min="0" max="25" value="${m.lab}">
        </div>
      ` : '<div></div>'}
    </div>
  `, () => {
    m.mid = parseFloat($('em_mid')?.value) || 0;
    m.fin = parseFloat($('em_fin')?.value) || 0;
    m.asgn = parseFloat($('em_asgn')?.value) || 0;
    m.lab = parseFloat($('em_lab')?.value) || 0;
    computeMark(m);
    closeModal();
    loadSection('marks');
    toast('Marks updated!', 'success');
  });
}

function deleteMark(id) {
  DB.marks = DB.marks.filter(x => x.id !== id);
  loadSection('marks');
  toast('Mark record deleted', 'info');
}

/* ==========================================================================
   RESULTS
   ========================================================================== */

function renderResults() {
  const tbody = DB.students.map(s => {
    const d = DB.depts.find(x => x.id === s.dept);
    const p = DB.progs.find(x => x.id === s.prog);
    const sm = DB.marks.filter(m => m.sid === s.id);
    return `<tr>
      <td>
        <div style="display:flex;align-items:center;gap:.6rem;">
          <div class="ava" style="width:30px;height:30px;font-size:.75rem;">${s.name[0]}</div>
          <div>
            <div style="font-weight:600;">${s.name}</div>
            <div style="font-size:.73rem;color:var(--text-muted);">${s.roll}</div>
          </div>
        </div>
      </td>
      <td>${p ? p.code : '—'}</td>
      <td>${d ? d.name : '—'}</td>
      <td>Sem ${s.sem}</td>
      <td>${sm.length} subjects</td>
      <td><span class="badge ${s.cgpa>=3.5?'b-gn':s.cgpa>=2.5?'b-bl':s.cgpa>=1?'b-or':'b-er'}">${s.cgpa.toFixed(2)} CGPA</span></td>
      <td>
        <div class="abtns">
          <button class="bico b-view" title="View Result Card" onclick="viewResultCard(${s.id})">📋</button>
        </div>
      </td>
    </tr>`;
  }).join('');

  return `
    <div class="tc">
      <div class="th">
        <span class="ttl">Result Summary <span class="badge b-bl">${DB.students.length}</span></span>
      </div>
      <div class="table-responsive">
        <table>
          <thead>
            <tr>
              <th>Student</th>
              <th>Program</th>
              <th>Department</th>
              <th>Semester</th>
              <th>Subjects</th>
              <th>CGPA</th>
              <th>Result Card</th>
            </tr>
          </thead>
          <tbody>${tbody || `<tr><td colspan="7"><div class="empty"><div class="ei">📋</div><h3>No results</h3></div></td></tr>`}</tbody>
        </table>
      </div>
    </div>
  `;
}

function viewResultCard(id) {
  const s = DB.students.find(x => x.id === id);
  const d = DB.depts.find(x => x.id === s.dept);
  const p = DB.progs.find(x => x.id === s.prog);
  const sm = DB.marks.filter(m => m.sid === s.id);
  const cgpa = sm.length ? (sm.reduce((a,m) => a + m.gpa, 0) / sm.length).toFixed(2) : '0.00';

  const rows = sm.map(m => {
    const sub = DB.subjects.find(x => x.id === m.subid);
    const max = sub?.type === 'Lab+Theory' ? 155 : 130;
    const pct = Math.round((m.total / max) * 100);
    return `<tr>
      <td>${sub ? sub.name : '—'}</td>
      <td>${sub ? sub.code : '—'}</td>
      <td style="text-align:center;">${m.mid}</td>
      <td style="text-align:center;">${m.fin}</td>
      <td style="text-align:center;">${m.asgn}</td>
      <td style="text-align:center;">${m.total}</td>
      <td style="text-align:center;">${pct}%</td>
      <td class="${gradeClass(m.grade)}" style="text-align:center;">${m.grade}</td>
      <td style="text-align:center;">${m.gpa.toFixed(1)}</td>
    </tr>`;
  }).join('') || '<tr><td colspan="9" style="text-align:center;padding:2rem;">No marks entered for this student</td></tr>';

  openModal(`Result Card — ${s.name}`, `
    <div class="res-info-box">
      <div>
        <div class="rib-lbl">Student</div>
        <div class="rib-val">${s.name}</div>
        <div class="rib-sub">${s.roll}</div>
      </div>
      <div>
        <div class="rib-lbl">Program</div>
        <div class="rib-val">${p ? p.name : '—'}</div>
        <div class="rib-sub">${d ? d.name : '—'}</div>
      </div>
      <div style="text-align:right;">
        <div class="rib-lbl">CGPA</div>
        <div class="gpa-num">${cgpa}</div>
      </div>
    </div>
    <div class="table-responsive">
      <table style="font-size:.8rem;">
        <thead>
          <tr>
            <th>Subject</th>
            <th>Code</th>
            <th style="text-align:center;">Mid</th>
            <th style="text-align:center;">Final</th>
            <th style="text-align:center;">Asgn</th>
            <th style="text-align:center;">Total</th>
            <th style="text-align:center;">%</th>
            <th style="text-align:center;">Grade</th>
            <th style="text-align:center;">GP</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  `, null);
}

/* ==========================================================================
   ADMINS CRUD
   ========================================================================== */

function renderAdmins() {
  const tbody = DB.admins.map(a => `
    <tr>
      <td>
        <div style="display:flex;align-items:center;gap:.6rem;">
          <div class="ava" style="width:30px;height:30px;font-size:.75rem;">${a.name[0]}</div>
          <div>
            <div style="font-weight:600;">${a.name}</div>
            <div style="font-size:.73rem;color:var(--text-muted);">${a.email}</div>
          </div>
        </div>
      </td>
      <td><span class="badge b-pu">@${a.user}</span></td>
      <td><span class="badge b-cy">${a.role}</span></td>
      <td><span class="badge ${a.status==='Active'?'b-gn':'b-er'}">${a.status}</span></td>
      <td>
        <div class="abtns">
          <button class="bico b-edit" onclick="openEditAdmin(${a.id})">✏️</button>
          <button class="bico b-del" onclick="confirmDelete('Admin', ${a.id}, 'admin')">🗑️</button>
        </div>
      </td>
    </tr>
  `).join('');

  return `
    <div class="tc">
      <div class="th">
        <span class="ttl">System Admins <span class="badge b-pu">${DB.admins.length}</span></span>
      </div>
      <div class="table-responsive">
        <table>
          <thead>
            <tr>
              <th>Admin</th>
              <th>Username</th>
              <th>Role</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>${tbody}</tbody>
        </table>
      </div>
    </div>
  `;
}

function openAddAdmin() {
  openModal('Add Administrator', `
    <div class="fgrid">
      <div class="fg">
        <label>Full Name *</label>
        <input id="f_an" placeholder="Admin Name">
      </div>
      <div class="fg">
        <label>Username *</label>
        <input id="f_au" placeholder="username">
      </div>
    </div>
    <div class="fg">
      <label>Email *</label>
      <input id="f_ae" type="email" placeholder="admin@edu.pk">
    </div>
    <div class="fgrid">
      <div class="fg">
        <label>Role</label>
        <select id="f_ar">
          <option>Super Admin</option>
          <option>Exam Controller</option>
          <option>Department Admin</option>
          <option>Data Entry</option>
        </select>
      </div>
      <div class="fg">
        <label>Status</label>
        <select id="f_ast">
          <option>Active</option>
          <option>Inactive</option>
        </select>
      </div>
    </div>
    <div class="fg">
      <label>Password *</label>
      <input id="f_apw" type="password" placeholder="••••••••">
    </div>
  `, () => {
    const name = gt('f_an');
    const user = gt('f_au');
    const email = gt('f_ae');
    
    if (!name || !user || !email) {
      toast('Name, Username and Email are required', 'error');
      return;
    }
    
    DB.admins.push({ 
      id: NID.admins++, 
      name, 
      user, 
      email, 
      role: gv('f_ar'), 
      status: gv('f_ast') 
    });
    
    closeModal();
    loadSection('admins');
    toast('Admin added!', 'success');
  });
}

function openEditAdmin(id) {
  const a = DB.admins.find(x => x.id === id);
  if (!a) return;
  
  openModal('Edit Administrator', `
    <div class="fgrid">
      <div class="fg">
        <label>Full Name *</label>
        <input id="f_an" value="${a.name}">
      </div>
      <div class="fg">
        <label>Username *</label>
        <input id="f_au" value="${a.user}">
      </div>
    </div>
    <div class="fg">
      <label>Email *</label>
      <input id="f_ae" value="${a.email}">
    </div>
    <div class="fgrid">
      <div class="fg">
        <label>Role</label>
        <select id="f_ar">
          <option ${a.role==='Super Admin'?'selected':''}>Super Admin</option>
          <option ${a.role==='Exam Controller'?'selected':''}>Exam Controller</option>
          <option ${a.role==='Department Admin'?'selected':''}>Department Admin</option>
          <option ${a.role==='Data Entry'?'selected':''}>Data Entry</option>
        </select>
      </div>
      <div class="fg">
        <label>Status</label>
        <select id="f_ast">
          <option ${a.status==='Active'?'selected':''}>Active</option>
          <option ${a.status==='Inactive'?'selected':''}>Inactive</option>
        </select>
      </div>
    </div>
  `, () => {
    a.name = gt('f_an') || a.name;
    a.user = gt('f_au') || a.user;
    a.email = gt('f_ae') || a.email;
    a.role = gv('f_ar');
    a.status = gv('f_ast');
    closeModal();
    loadSection('admins');
    toast('Admin updated!', 'success');
  });
}

function deleteAdmin(id) {
  if (id === 1) {
    toast('Cannot delete the Super Admin account', 'error');
    return;
  }
  
  DB.admins = DB.admins.filter(x => x.id !== id);
  loadSection('admins');
  toast('Admin deleted', 'info');
}

/* ==========================================================================
   STUDENT PORTAL
   ========================================================================== */

const LOGGED_STUDENT_ID = 1;

function stuTab(tab) {
  document.querySelectorAll('.stab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.stab').forEach(t => {
    if (t.textContent.toLowerCase().includes(tab.substring(0, 5))) {
      t.classList.add('active');
    }
  });
  
  const C = $('SC');
  
  if (tab === 'results') {
    C.innerHTML = renderStudentResults();
  }
  if (tab === 'subjects') {
    C.innerHTML = renderStudentSubjects();
  }
  if (tab === 'profile') {
    C.innerHTML = renderStudentProfile();
  }
}

function renderStudentResults() {
  const s = DB.students.find(x => x.id === LOGGED_STUDENT_ID);
  const sm = DB.marks.filter(m => m.sid === LOGGED_STUDENT_ID);
  const d = DB.depts.find(x => x.id === s.dept);
  const p = DB.progs.find(x => x.id === s.prog);
  const gpa = sm.length ? (sm.reduce((a,m) => a + m.gpa, 0) / sm.length).toFixed(2) : '0.00';

  const rows = sm.map(m => {
    const sub = DB.subjects.find(x => x.id === m.subid);
    const max = sub?.type === 'Lab+Theory' ? 155 : 130;
    const pct = Math.round((m.total / max) * 100);
    return `<tr>
      <td>
        <strong>${sub ? sub.name : '—'}</strong>
        <br><span style="font-size:.73rem;color:var(--text-muted);">${sub ? sub.code : ''}</span>
      </td>
      <td style="text-align:center;">${m.mid}/50</td>
      <td style="text-align:center;">${m.fin}/80</td>
      <td style="text-align:center;">${m.asgn}/20</td>
      <td style="text-align:center;">${m.total}</td>
      <td>
        <div class="gbar">
          <div class="gbar-track">
            <div class="gbar-fill" style="width:${pct}%"></div>
          </div>
          <span style="font-size:.72rem;color:var(--text-muted);min-width:35px;">${pct}%</span>
        </div>
      </td>
      <td class="${gradeClass(m.grade)}" style="text-align:center;">${m.grade}</td>
      <td style="text-align:center;">${m.gpa.toFixed(1)}</td>
    </tr>`;
  }).join('') || '<tr><td colspan="8" style="text-align:center;padding:2.5rem;">No results published yet.</td></tr>';

  return `
    <div class="sgrid">
      <div class="sc">
        <div class="si si-pu">🏆</div>
        <div class="sv">${gpa}</div>
        <div class="sl">Current GPA</div>
      </div>
      <div class="sc">
        <div class="si si-cy">📚</div>
        <div class="sv">${sm.length}</div>
        <div class="sl">Subjects</div>
      </div>
      <div class="sc">
        <div class="si si-gn">✅</div>
        <div class="sv">${sm.filter(m => m.grade !== 'F').length}</div>
        <div class="sl">Passed</div>
      </div>
      <div class="sc">
        <div class="si si-or">🎓</div>
        <div class="sv" style="font-size:1.1rem;padding-top:.5rem;">Sem ${s.sem}</div>
        <div class="sl">Semester</div>
      </div>
    </div>
    
    <div class="rc">
      <div class="rch">
        <div>
          <h3>${s.name}</h3>
          <div class="sb2">${p ? p.name : '—'} · ${d ? d.name : '—'} · ${s.roll}</div>
        </div>
        <div>
          <div class="gpa-num">${gpa}</div>
          <div class="gpa-lbl">SESSION GPA</div>
        </div>
      </div>
      <div class="table-responsive">
        <table>
          <thead>
            <tr>
              <th>Subject</th>
              <th style="text-align:center;">Midterm</th>
              <th style="text-align:center;">Final</th>
              <th style="text-align:center;">Assignments</th>
              <th style="text-align:center;">Total</th>
              <th>Performance</th>
              <th style="text-align:center;">Grade</th>
              <th style="text-align:center;">GP</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    </div>
  `;
}

function renderStudentSubjects() {
  const s = DB.students.find(x => x.id === LOGGED_STUDENT_ID);
  const ps = DB.subjects.filter(sub => sub.prog === s.prog && sub.status === 'Active');
  
  const rows = ps.map(sub => `
    <tr>
      <td><strong>${sub.name}</strong></td>
      <td><span class="badge b-pu">${sub.code}</span></td>
      <td>${sub.credits} Cr</td>
      <td><span class="badge b-cy">${sub.type}</span></td>
      <td><span class="badge b-gn">${sub.status}</span></td>
    </tr>
  `).join('');

  return `
    <div class="tc">
      <div class="th">
        <span class="ttl">Enrolled Subjects <span class="badge b-pu">${ps.length}</span></span>
      </div>
      <div class="table-responsive">
        <table>
          <thead>
            <tr>
              <th>Subject Name</th>
              <th>Code</th>
              <th>Credits</th>
              <th>Type</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>${rows || `<tr><td colspan="5"><div class="empty"><div class="ei">📚</div><h3>No subjects found</h3></div></td></tr>`}</tbody>
        </table>
      </div>
    </div>
  `;
}

function renderStudentProfile() {
  const s = DB.students.find(x => x.id === LOGGED_STUDENT_ID);
  const d = DB.depts.find(x => x.id === s.dept);
  const p = DB.progs.find(x => x.id === s.prog);
  const sess = DB.sessions.find(x => x.id === s.sess);

  const academic = [
    ['Department', d ? d.name : '—'],
    ['Program', p ? p.name : '—'],
    ['Session', sess ? sess.name : '—'],
    ['Semester', 'Semester ' + s.sem],
    ['CGPA', s.cgpa.toFixed(2)],
    ['Status', s.status]
  ];
  
  const personal = [
    ['Full Name', s.name],
    ['Email', s.email],
    ['Phone', s.phone || '—'],
    ['Date of Birth', s.dob || '—'],
    ['Roll Number', s.roll]
  ];

  const makeRows = arr => arr.map(([k,v]) => `
    <div class="prof-row">
      <span class="pk">${k}</span>
      <span class="pv">${v}</span>
    </div>
  `).join('');

  return `
    <div class="prh">
      <div class="prava">${s.name[0]}</div>
      <div class="pri">
        <h2>${s.name}</h2>
        <p>${s.email} · ${s.phone || '—'}</p>
        <div class="pri-badges">
          <span class="badge b-pu">${s.roll}</span>
          <span class="badge b-cy">${p ? p.code : '—'}</span>
          <span class="badge b-gn">${s.status}</span>
        </div>
      </div>
    </div>
    
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:1.2rem;">
      <div class="prof-info-card">
        <h3>Academic Info</h3>
        ${makeRows(academic)}
      </div>
      <div class="prof-info-card">
        <h3>Personal Info</h3>
        ${makeRows(personal)}
      </div>
    </div>
  `;
}

/* ==========================================================================
   MODAL SYSTEM
   ========================================================================== */

let _onSave = null;

function openModal(title, bodyHTML, onSave) {
  $('modal-title').textContent = title;
  $('modal-body').innerHTML = bodyHTML;
  $('modal-save').style.display = onSave ? 'inline-flex' : 'none';
  _onSave = onSave;
  $('modal-overlay').classList.add('open');
}

function saveModal() {
  if (typeof _onSave === 'function') {
    _onSave();
  }
}

function closeModal() {
  $('modal-overlay').classList.remove('open');
  _onSave = null;
}

/* ==========================================================================
   CONFIRM DELETE
   ========================================================================== */

function confirmDelete(label, id, type) {
  const deleteMap = {
    dept: deleteDept,
    prog: deleteProg,
    session: deleteSession,
    subject: deleteSubject,
    student: deleteStudent,
    mark: deleteMark,
    admin: deleteAdmin
  };

  $('modal-title').textContent = 'Confirm Delete';
  $('modal-body').innerHTML = `
    <div class="confirm-dialog" style="border:none;padding:0;box-shadow:none;">
      <div class="cd-icon">🗑️</div>
      <h3>Delete this ${label}?</h3>
      <p>This action <strong>cannot be undone</strong>. The record will be permanently removed.</p>
      <div class="cd-btns">
        <button class="btn-cancel" onclick="closeModal()">Cancel</button>
        <button class="btn-confirm-del" id="confirmDelBtn">Yes, Delete</button>
      </div>
    </div>
  `;
  $('modal-save').style.display = 'none';
  $('modal-overlay').classList.add('open');

  document.getElementById('confirmDelBtn').onclick = () => {
    closeModal();
    if (deleteMap[type]) {
      deleteMap[type](id);
    }
  };
}

/* ==========================================================================
   TOAST NOTIFICATIONS
   ========================================================================== */

function toast(msg, type = 'success') {
  const icons = { success:'✅', error:'❌', info:'ℹ️' };
  const t = document.createElement('div');
  t.className = `toast t-${type}`;
  t.innerHTML = `<span class="t-ico">${icons[type] || '✅'}</span><span class="t-msg">${msg}</span>`;
  $('TC').appendChild(t);
  setTimeout(() => t.style.opacity = '0', 3000);
  setTimeout(() => t.remove(), 3400);
}

/* Initialize default view */
window.onload = function() {
  loadSection('overview');
  stuTab('results');
};