import { useEffect, useState, useRef } from 'react'
import { createClient } from '@supabase/supabase-js'
import { supabase } from './lib/supabaseClient'
import './App.css'

const SPLASH_DURATION = 2500

export default function App() {
  const [stage, setStage] = useState('splash')
  const [user, setUser] = useState(null)
  const [profile, setProfile] = useState(null)
  const [theme, setTheme] = useState(() => localStorage.getItem('inclua-theme') || 'dark')
  const [mode, setMode] = useState('login')
  const [currentTab, setCurrentTab] = useState('home')

  // Auth States
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  // Occurrence States
  const [occurrenceCategory, setOccurrenceCategory] = useState('equipment')
  const [occurrenceDesc, setOccurrenceDesc] = useState('')
  const [occurrenceLocation, setOccurrenceLocation] = useState('')

  // Stats States
  const [totalWorkouts, setTotalWorkouts] = useState(0)
  const [totalHits, setTotalHits] = useState(0)

  // Profile & Avatar States
  const [weight, setWeight] = useState('')
  const [height, setHeight] = useState('')
  const [hasVisual, setHasVisual] = useState(false)
  const [hasMobility, setHasMobility] = useState(false)
  const [hasHearing, setHasHearing] = useState(false)
  const [hasIntellectual, setHasIntellectual] = useState(false)
  const [uploadingAvatar, setUploadingAvatar] = useState(false)

  // Schedule States
  const [classes, setClasses] = useState([])
  const [myBookings, setMyBookings] = useState([])
  const [selectedClass, setSelectedClass] = useState(null)

  // Admin/Employee: Gerenciar Aula (Editar + Alunos Inscritos)
  const [classAttendees, setClassAttendees] = useState([])
  const [loadingAttendees, setLoadingAttendees] = useState(false)
  const [isEditingClass, setIsEditingClass] = useState(false)
  const [editClassName, setEditClassName] = useState('')
  const [editClassInstructor, setEditClassInstructor] = useState('')
  const [editClassSchedule, setEditClassSchedule] = useState('')
  const [editClassSpots, setEditClassSpots] = useState('10')
  const [editClassAccessible, setEditClassAccessible] = useState(true)
  const [editClassDesc, setEditClassDesc] = useState('')
  const [editClassImage, setEditClassImage] = useState('')

  // Workout States
  const [workouts, setWorkouts] = useState([])
  const [selectedWorkout, setSelectedWorkout] = useState(null)
  const [exercises, setExercises] = useState([])
  const [selectedExercise, setSelectedExercise] = useState(null)
  const [adaptations, setAdaptations] = useState([])
  const [showAdaptation, setShowAdaptation] = useState(false)
  const [expandedAdaptation, setExpandedAdaptation] = useState(null)

  // Active Workout States
  const [isWorkoutActive, setIsWorkoutActive] = useState(false)
  const [workoutTimer, setWorkoutTimer] = useState(0)
  const [completedExercises, setCompletedExercises] = useState([])
  const timerRef = useRef(null)

  // CRUD States (Aluno)
  const [newWorkoutName, setNewWorkoutName] = useState('')
  const [newWorkoutDesc, setNewWorkoutDesc] = useState('')
  const [newWorkoutCover, setNewWorkoutCover] = useState('')
  const [isCreatingWorkout, setIsCreatingWorkout] = useState(false)
  const [editingWorkoutId, setEditingWorkoutId] = useState(null)

  const [isAddingExercise, setIsAddingExercise] = useState(false)
  const [catalogList, setCatalogList] = useState([])
  const [filterGroup, setFilterGroup] = useState('Todos')
  const [selectedCatalogEx, setSelectedCatalogEx] = useState(null)
  const [newExSets, setNewExSets] = useState('3')
  const [newExReps, setNewExReps] = useState('12 repetições')
  const [newExRest, setNewExRest] = useState('60')

  // Admin / Staff States
  const [adminStats, setAdminStats] = useState({ students: 0, employees: 0, openReports: 0, activeClasses: 0, payrollTotal: 0 })
  const [allReports, setAllReports] = useState([])
  const [selectedReport, setSelectedReport] = useState(null)
  const [staffNotes, setStaffNotes] = useState('')
  const [reportFilter, setReportFilter] = useState('all')
  const [adminManageTab, setAdminManageTab] = useState('classes')

  // Admin/Employee: Nova Aula (gym_classes)
  const [className, setClassName] = useState('')
  const [classInstructor, setClassInstructor] = useState('')
  const [classSchedule, setClassSchedule] = useState('')
  const [classSpots, setClassSpots] = useState('10')
  const [classAccessible, setClassAccessible] = useState(true)
  const [classDesc, setClassDesc] = useState('')
  const [classImage, setClassImage] = useState('')

  // Admin/Employee: Novo Exercício no Catálogo + Adaptação
  const [catExName, setCatExName] = useState('')
  const [catExMuscle, setCatExMuscle] = useState('Peito')
  const [catExMedia, setCatExMedia] = useState('')
  const [catExDesc, setCatExDesc] = useState('')
  const [catAdaptType, setCatAdaptType] = useState('mobility')
  const [catAdaptInstructions, setCatAdaptInstructions] = useState('')
  const [catAdaptAlt, setCatAdaptAlt] = useState('')

  // Admin/Employee: Editar Exercício Existente e suas Adaptações
  const [adminCatalogFilter, setAdminCatalogFilter] = useState('Todos')
  const [adminCatalogSearch, setAdminCatalogSearch] = useState('')
  const [editingCatalogItem, setEditingCatalogItem] = useState(null)
  const [editExName, setEditExName] = useState('')
  const [editExMuscle, setEditExMuscle] = useState('Peito')
  const [editExMedia, setEditExMedia] = useState('')
  const [editExDesc, setEditExDesc] = useState('')
  const [editingAdaptations, setEditingAdaptations] = useState([])
  const [newEditAdaptType, setNewEditAdaptType] = useState('mobility')
  const [newEditAdaptInstructions, setNewEditAdaptInstructions] = useState('')
  const [newEditAdaptAlt, setNewEditAdaptAlt] = useState('')

  // Admin & Employee: Gestão de Alunos e Funcionários
  const [peopleSubTab, setPeopleSubTab] = useState('students')
  const [studentsList, setStudentsList] = useState([])
  const [employeesList, setEmployeesList] = useState([])
  const [peopleSearch, setPeopleSearch] = useState('')

  // Admin: Cadastro e Edição de Funcionários
  const [empFullName, setEmpFullName] = useState('')
  const [empEmail, setEmpEmail] = useState('')
  const [empPassword, setEmpPassword] = useState('')
  const [empJobTitle, setEmpJobTitle] = useState('Instrutor(a)')
  const [empSalary, setEmpSalary] = useState('')
  const [editingEmployee, setEditingEmployee] = useState(null)
  const [editEmpName, setEditEmpName] = useState('')
  const [editEmpJobTitle, setEditEmpJobTitle] = useState('')
  const [editEmpSalary, setEditEmpSalary] = useState('')

  // Admin & Employee: Prescrever Treino para um Aluno
  const [prescribingStudent, setPrescribingStudent] = useState(null)
  const [studentWorkoutsList, setStudentWorkoutsList] = useState([])
  const [prescWorkoutName, setPrescWorkoutName] = useState('')
  const [prescWorkoutDesc, setPrescWorkoutDesc] = useState('')
  const [prescSelectedWorkout, setPrescSelectedWorkout] = useState(null)
  const [prescExercises, setPrescExercises] = useState([])
  const [prescCatalogId, setPrescCatalogId] = useState('')
  const [prescSets, setPrescSets] = useState('3')
  const [prescReps, setPrescReps] = useState('12 repetições')
  const [prescRest, setPrescRest] = useState('60')

  // Employee: Meu Perfil Profissional
  const [myStaffInfo, setMyStaffInfo] = useState(null)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('inclua-theme', theme)
  }, [theme])

  useEffect(() => {
    if (isWorkoutActive) {
      timerRef.current = setInterval(() => setWorkoutTimer(prev => prev + 1), 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [isWorkoutActive]);

  useEffect(() => {
    let alive = true
    const startedAt = Date.now()
    
    const reveal = (session) => {
      if (!alive) return
      setUser(session?.user ?? null)
      
      const remaining = Math.max(0, SPLASH_DURATION - (Date.now() - startedAt))
      window.setTimeout(() => {
        if (alive) setStage(session?.user ? 'home' : 'auth')
      }, remaining)
    }

    supabase.auth.getSession().then(({ data }) => reveal(data?.session))
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (!alive) return
      setUser(session?.user ?? null)
      if (stage !== 'splash') {
        if (session?.user) setStage('home')
        else setStage('auth')
      }
    })

    return () => { alive = false; subscription.unsubscribe() }
  }, [stage])

  const isAdmin = profile?.role === 'admin'
  const isEmployee = profile?.role === 'employee'
  const isStaff = isAdmin || isEmployee

  useEffect(() => {
    if (user) {
      supabase.from('profiles').select('*').eq('id', user.id).single().then(({ data }) => {
        if (data) {
          setProfile(data)
          if (data.role === 'admin') {
            setCurrentTab(prev => prev === 'home' ? 'admin-dashboard' : prev)
          } else if (data.role === 'employee') {
            setCurrentTab(prev => prev === 'home' ? 'emp-dashboard' : prev)
            supabase.from('staff_details').select('*').eq('user_id', user.id).single().then(({ data: stData }) => {
              if (stData) setMyStaffInfo(stData)
            })
          }
        }
      })
      supabase.from('student_details').select('*').eq('user_id', user.id).single().then(({ data }) => {
        if (data) {
          setWeight(data.weight || ''); setHeight(data.height || '')
          setHasVisual(data.has_visual_disability || false); setHasMobility(data.has_mobility_disability || false)
          setHasHearing(data.has_hearing_disability || false); setHasIntellectual(data.has_intellectual_disability || false)
        }
      })
      fetchWorkouts();
      fetchStats();
      fetchSchedule();
    } else {
      setProfile(null); setCurrentTab('home'); setWorkouts([]); setClasses([]); setMyBookings([]); setMyStaffInfo(null)
    }
  }, [user])

  useEffect(() => {
    if (user && isStaff) {
      fetchAdminData();
      if (currentTab === 'admin-manage') {
        loadCatalogItems();
      }
      if (currentTab === 'admin-people' || currentTab === 'emp-students') {
        fetchPeopleData();
        loadCatalogItems();
      }
    }
  }, [user, isStaff, currentTab])

  // --- UPLOAD DE FOTO DE PERFIL NO SUPABASE STORAGE ---
  async function handleAvatarUpload(e) {
    const file = e.target.files?.[0];
    if (!file || !user) return;

    if (!file.type.startsWith('image/')) {
      setError('Por favor, selecione um arquivo de imagem válido (JPG, PNG ou WebP).');
      return;
    }

    if (file.size > 3 * 1024 * 1024) {
      setError('A imagem deve ter no máximo 3 MB.');
      return;
    }

    clearFeedback();
    setUploadingAvatar(true);

    try {
      const fileExt = file.name.split('.').pop();
      const filePath = `${user.id}/avatar-${Date.now()}.${fileExt}`;

      const { error: uploadError } = await supabase.storage
        .from('avatars')
        .upload(filePath, file, { upsert: true });

      if (uploadError) {
        setError('Erro ao enviar foto: ' + uploadError.message);
        setUploadingAvatar(false);
        return;
      }

      const { data: publicUrlData } = supabase.storage
        .from('avatars')
        .getPublicUrl(filePath);

      const publicUrl = publicUrlData.publicUrl;

      const { error: updateProfileErr } = await supabase
        .from('profiles')
        .update({ avatar_url: publicUrl })
        .eq('id', user.id);

      if (updateProfileErr) {
        setError('Foto enviada, mas erro ao salvar no perfil: ' + updateProfileErr.message);
      } else {
        setProfile(prev => prev ? { ...prev, avatar_url: publicUrl } : prev);
        setMessage('Foto de perfil atualizada!');
      }
    } catch (err) {
      setError('Erro inesperado ao subir imagem: ' + err.message);
    }

    setUploadingAvatar(false);
  }

  async function loadCatalogItems() {
    const { data } = await supabase.from('exercise_catalog').select('*').order('name');
    if (data) setCatalogList(data);
  }

  async function fetchAdminData() {
    const { count: studentsCount } = await supabase
      .from('profiles')
      .select('*', { count: 'exact', head: true })
      .eq('role', 'student');

    const { count: employeesCount } = await supabase
      .from('profiles')
      .select('*', { count: 'exact', head: true })
      .eq('role', 'employee');

    const { data: reportsData } = await supabase
      .from('safety_reports')
      .select('*, reporter:profiles!safety_reports_reporter_id_fkey(full_name)')
      .order('created_at', { ascending: false });

    const { count: classesCount } = await supabase
      .from('gym_classes')
      .select('*', { count: 'exact', head: true });

    let payroll = 0;
    if (isAdmin) {
      const { data: staffData } = await supabase.from('staff_details').select('salary');
      if (staffData) {
        payroll = staffData.reduce((acc, item) => acc + (parseFloat(item.salary) || 0), 0);
      }
    }

    const list = reportsData || [];
    setAllReports(list);
    setAdminStats({
      students: studentsCount || 0,
      employees: employeesCount || 0,
      openReports: list.filter(r => r.status !== 'resolved').length,
      activeClasses: classesCount || 0,
      payrollTotal: payroll
    });
  }

  // --- CARREGAR ALUNOS E FUNCIONÁRIOS ---
  async function fetchPeopleData() {
    const { data: studentsProfiles } = await supabase
      .from('profiles')
      .select('*')
      .eq('role', 'student')
      .order('full_name');

    const { data: detailsData } = await supabase.from('student_details').select('*');

    if (studentsProfiles) {
      const mergedStudents = studentsProfiles.map(st => ({
        ...st,
        details: detailsData?.find(d => d.user_id === st.id) || null
      }));
      setStudentsList(mergedStudents);
    }

    if (isAdmin) {
      const { data: empProfiles } = await supabase
        .from('profiles')
        .select('*')
        .eq('role', 'employee')
        .order('full_name');

      const { data: staffData } = await supabase.from('staff_details').select('*');

      if (empProfiles) {
        const mergedEmps = empProfiles.map(emp => ({
          ...emp,
          staff: staffData?.find(s => s.user_id === emp.id) || null
        }));
        setEmployeesList(mergedEmps);
      }
    }
  }

  // --- ADMIN: CADASTRAR FUNCIONÁRIO COM E-MAIL, SENHA E SALÁRIO ---
  async function handleCreateEmployee(e) {
    e.preventDefault();
    clearFeedback();
    if (empPassword.length < 6) {
      setError('A senha deve ter no mínimo 6 caracteres.');
      return;
    }
    setBusy(true);

    try {
      const tempSupabase = createClient(
        import.meta.env.VITE_SUPABASE_URL,
        import.meta.env.VITE_SUPABASE_ANON_KEY,
        {
          auth: {
            persistSession: false,
            autoRefreshToken: false,
            detectSessionInUrl: false
          }
        }
      );

      const { data: signUpData, error: signUpError } = await tempSupabase.auth.signUp({
        email: empEmail.trim(),
        password: empPassword,
        options: {
          data: { full_name: empFullName.trim() }
        }
      });

      if (signUpError) {
        setError('Erro ao criar conta de acesso: ' + signUpError.message);
        setBusy(false);
        return;
      }

      const newUserId = signUpData?.user?.id;
      if (!newUserId) {
        setError('Não foi possível obter o ID do funcionário criado.');
        setBusy(false);
        return;
      }

      const { error: rpcError } = await supabase.rpc('register_employee_profile', {
        target_user_id: newUserId,
        emp_name: empFullName.trim(),
        emp_job_title: empJobTitle.trim() || 'Instrutor(a)',
        emp_salary: parseFloat(empSalary) || 0
      });

      if (rpcError) {
        setError('Conta criada, mas erro ao salvar cargo/salário: ' + rpcError.message);
        setBusy(false);
        return;
      }

      setMessage(`Funcionário(a) ${empFullName} cadastrado(a) com sucesso!`);
      setEmpFullName('');
      setEmpEmail('');
      setEmpPassword('');
      setEmpJobTitle('Instrutor(a)');
      setEmpSalary('');
      await fetchPeopleData();
      await fetchAdminData();
    } catch (err) {
      setError('Erro inesperado: ' + err.message);
    }
    setBusy(false);
  }

  function openEditEmployeeModal(emp) {
    setEditingEmployee(emp);
    setEditEmpName(emp.full_name || '');
    setEditEmpJobTitle(emp.staff?.job_title || 'Instrutor(a)');
    setEditEmpSalary(emp.staff?.salary != null ? String(emp.staff.salary) : '0');
  }

  async function saveEmployeeEdit(e) {
    e.preventDefault();
    if (!editingEmployee) return;
    setBusy(true);

    const { error: profErr } = await supabase
      .from('profiles')
      .update({ full_name: editEmpName.trim() })
      .eq('id', editingEmployee.id);

    const { error: staffErr } = await supabase
      .from('staff_details')
      .upsert({
        user_id: editingEmployee.id,
        job_title: editEmpJobTitle.trim(),
        salary: parseFloat(editEmpSalary) || 0
      });

    if (profErr || staffErr) {
      alert('Erro ao atualizar funcionário: ' + (profErr?.message || staffErr?.message));
    } else {
      setEditingEmployee(null);
      await fetchPeopleData();
      await fetchAdminData();
    }
    setBusy(false);
  }

  async function demoteEmployeeToStudent(emp) {
    if (!window.confirm(`Remover ${emp.full_name || 'este funcionário'} da equipe e converter para perfil de aluno?`)) return;
    setBusy(true);
    await supabase.from('staff_details').delete().eq('user_id', emp.id);
    const { error } = await supabase.from('profiles').update({ role: 'student' }).eq('id', emp.id);
    if (error) {
      alert('Erro: ' + error.message);
    } else {
      setEditingEmployee(null);
      await fetchPeopleData();
      await fetchAdminData();
    }
    setBusy(false);
  }

  // --- PRESCRIÇÃO DE TREINOS PARA ALUNO (COM NOME DO PROFESSOR SALVO EM created_by) ---
  async function openStudentPrescription(student) {
    setPrescribingStudent(student);
    setPrescSelectedWorkout(null);
    setPrescWorkoutName('');
    setPrescWorkoutDesc('');
    const { data } = await supabase
      .from('workouts')
      .select('*, creator:profiles!workouts_created_by_fkey(full_name)')
      .eq('user_id', student.id)
      .order('created_at', { ascending: false });
    setStudentWorkoutsList(data || []);
  }

  async function createWorkoutForStudent(e) {
    e.preventDefault();
    if (!prescribingStudent) return;
    setBusy(true);
    const { data, error } = await supabase
      .from('workouts')
      .insert([{
        user_id: prescribingStudent.id,
        created_by: user.id,
        name: prescWorkoutName,
        description: prescWorkoutDesc
      }])
      .select('*, creator:profiles!workouts_created_by_fkey(full_name)')
      .single();

    if (error) {
      alert('Erro ao criar treino para o aluno: ' + error.message);
    } else if (data) {
      setStudentWorkoutsList(prev => [data, ...prev]);
      setPrescWorkoutName('');
      setPrescWorkoutDesc('');
      await selectPrescribedWorkout(data);
    }
    setBusy(false);
  }

  async function deletePrescribedWorkout(workoutId) {
    if (!window.confirm('Excluir esta ficha de treino do aluno?')) return;
    setBusy(true);
    const { error } = await supabase.from('workouts').delete().eq('id', workoutId);
    if (error) {
      alert('Erro ao excluir ficha: ' + error.message);
    } else {
      setStudentWorkoutsList(prev => prev.filter(w => w.id !== workoutId));
      if (prescSelectedWorkout?.id === workoutId) {
        setPrescSelectedWorkout(null);
        setPrescExercises([]);
      }
    }
    setBusy(false);
  }

  async function selectPrescribedWorkout(w) {
    setPrescSelectedWorkout(w);
    const { data } = await supabase.from('exercises').select('*').eq('workout_id', w.id);
    setPrescExercises(data || []);
    if (catalogList.length > 0 && !prescCatalogId) {
      setPrescCatalogId(catalogList[0].id);
    }
  }

  async function addExerciseToPrescribedWorkout(e) {
    e.preventDefault();
    if (!prescSelectedWorkout || !prescCatalogId) return;
    const catItem = catalogList.find(c => c.id === prescCatalogId);
    if (!catItem) return;

    setBusy(true);
    const { error } = await supabase.from('exercises').insert([{
      workout_id: prescSelectedWorkout.id,
      catalog_id: catItem.id,
      name: catItem.name,
      muscle_group: catItem.muscle_group,
      media_url: catItem.media_url,
      sets: parseInt(prescSets) || 3,
      reps: prescReps,
      rest_time: parseInt(prescRest) || 60
    }]);

    if (error) {
      alert('Erro ao adicionar exercício: ' + error.message);
    } else {
      const { data } = await supabase.from('exercises').select('*').eq('workout_id', prescSelectedWorkout.id);
      setPrescExercises(data || []);
    }
    setBusy(false);
  }

  async function removeExerciseFromPrescribedWorkout(exId) {
    setBusy(true);
    await supabase.from('exercises').delete().eq('id', exId);
    setPrescExercises(prev => prev.filter(item => item.id !== exId));
    setBusy(false);
  }

  async function updateReportStatus(reportId, newStatus) {
    setBusy(true);
    const { error } = await supabase
      .from('safety_reports')
      .update({
        status: newStatus,
        staff_notes: staffNotes || null,
        assigned_to: user.id,
        updated_at: new Date().toISOString()
      })
      .eq('id', reportId);

    if (error) {
      alert('Erro ao atualizar ocorrência: ' + error.message);
    } else {
      setSelectedReport(prev => prev ? { ...prev, status: newStatus, staff_notes: staffNotes } : null);
      fetchAdminData();
    }
    setBusy(false);
  }

  // --- CRIAR AULA NA AGENDA (SALVA created_by COM O ID DO CRIADOR) ---
  async function createGymClass(e) {
    e.preventDefault();
    clearFeedback();
    setBusy(true);
    const { error } = await supabase.from('gym_classes').insert([{
      name: className,
      instructor: classInstructor,
      schedule: classSchedule,
      spots_available: parseInt(classSpots) || 10,
      is_accessible: classAccessible,
      description: classDesc,
      image_url: classImage || null,
      created_by: user.id
    }]);

    if (error) {
      setError('Erro ao cadastrar aula: ' + error.message);
    } else {
      setMessage('Aula cadastrada na agenda com sucesso!');
      setClassName(''); setClassInstructor(''); setClassSchedule('');
      setClassSpots('10'); setClassAccessible(true); setClassDesc(''); setClassImage('');
      fetchSchedule();
      fetchAdminData();
    }
    setBusy(false);
  }

  // Regra: Admin pode editar todas; Employee só pode editar se created_by === user.id
  const canManageSelectedClass = selectedClass
    ? (isAdmin || (isEmployee && selectedClass.created_by === user?.id))
    : false;

  async function handleSelectClass(cls) {
    setSelectedClass(cls);
    setIsEditingClass(false);
    setEditClassName(cls.name || '');
    setEditClassInstructor(cls.instructor || '');
    setEditClassSchedule(cls.schedule || '');
    setEditClassSpots(String(cls.spots_available ?? 10));
    setEditClassAccessible(Boolean(cls.is_accessible));
    setEditClassDesc(cls.description || '');
    setEditClassImage(cls.image_url || '');

    if (isStaff) {
      await fetchClassAttendees(cls.id);
    }
  }

  async function fetchClassAttendees(classId) {
    setLoadingAttendees(true);
    const { data: bookings, error } = await supabase
      .from('class_bookings')
      .select('*')
      .eq('class_id', classId);

    if (error) {
      alert('Erro ao buscar inscrições: ' + error.message);
      setClassAttendees([]);
      setLoadingAttendees(false);
      return;
    }

    if (bookings && bookings.length > 0) {
      const userIds = bookings.map(b => b.user_id || b.student_id).filter(Boolean);
      const { data: profilesData, error: profError } = await supabase
        .from('profiles')
        .select('id, full_name')
        .in('id', userIds);

      if (profError) {
        console.error('Erro ao buscar perfis dos inscritos:', profError.message);
      }

      const merged = bookings.map((b, idx) => {
        const uid = b.user_id || b.student_id;
        return {
          booking_key: b.id || `${classId}-${uid}-${idx}`,
          user_id: uid,
          created_at: b.created_at,
          student: profilesData?.find(p => p.id === uid) || null
        };
      });
      setClassAttendees(merged);
    } else {
      setClassAttendees([]);
    }
    setLoadingAttendees(false);
  }

  async function saveGymClassEdit(e) {
    e.preventDefault();
    if (!selectedClass || !canManageSelectedClass) return;
    setBusy(true);

    const updatedFields = {
      name: editClassName,
      instructor: editClassInstructor,
      schedule: editClassSchedule,
      spots_available: parseInt(editClassSpots) || 0,
      is_accessible: editClassAccessible,
      description: editClassDesc,
      image_url: editClassImage || null
    };

    const { error } = await supabase
      .from('gym_classes')
      .update(updatedFields)
      .eq('id', selectedClass.id);

    if (error) {
      alert('Erro ao atualizar aula: ' + error.message);
    } else {
      setSelectedClass(prev => prev ? { ...prev, ...updatedFields } : null);
      setIsEditingClass(false);
      await fetchSchedule();
      alert('Aula atualizada com sucesso!');
    }
    setBusy(false);
  }

  async function deleteGymClass(classId) {
    if (!canManageSelectedClass) return;
    if (!window.confirm('Tem certeza que deseja excluir esta aula e todas as inscrições dela?')) return;
    setBusy(true);
    await supabase.from('class_bookings').delete().eq('class_id', classId);
    const { error } = await supabase.from('gym_classes').delete().eq('id', classId);
    if (error) {
      alert('Erro ao excluir aula: ' + error.message);
    } else {
      setSelectedClass(null);
      await fetchSchedule();
      await fetchAdminData();
    }
    setBusy(false);
  }

  async function removeStudentFromClass(studentUserId) {
    if (!selectedClass) return;
    if (!window.confirm('Remover este aluno da aula?')) return;
    setBusy(true);
    const { error } = await supabase
      .from('class_bookings')
      .delete()
      .eq('class_id', selectedClass.id)
      .eq('user_id', studentUserId);

    if (error) {
      alert('Erro ao remover aluno: ' + error.message);
    } else {
      await fetchClassAttendees(selectedClass.id);
      await fetchSchedule();
    }
    setBusy(false);
  }

  async function createCatalogExercise(e) {
    e.preventDefault();
    clearFeedback();
    setBusy(true);

    const { data: insertedEx, error: exError } = await supabase
      .from('exercise_catalog')
      .insert([{
        name: catExName,
        muscle_group: catExMuscle,
        media_url: catExMedia || null,
        description: catExDesc || null
      }])
      .select()
      .single();

    if (exError) {
      setError('Erro ao cadastrar exercício: ' + exError.message);
      setBusy(false);
      return;
    }

    if (catAdaptInstructions.trim() && insertedEx) {
      const { error: adaptError } = await supabase
        .from('exercise_adaptations')
        .insert([{
          exercise_id: insertedEx.id,
          disability_type: catAdaptType,
          instructions: catAdaptInstructions,
          alternative_exercise: catAdaptAlt || null
        }]);

      if (adaptError) {
        setError('Exercício criado, mas erro ao salvar adaptação: ' + adaptError.message);
        setBusy(false);
        return;
      }
    }

    setMessage('Exercício adicionado ao catálogo com sucesso!');
    setCatExName(''); setCatExMedia(''); setCatExDesc('');
    setCatAdaptInstructions(''); setCatAdaptAlt('');
    loadCatalogItems();
    setBusy(false);
  }

  async function openEditCatalogItem(item) {
    clearFeedback();
    setEditingCatalogItem(item);
    setEditExName(item.name || '');
    setEditExMuscle(item.muscle_group || 'Peito');
    setEditExMedia(item.media_url || '');
    setEditExDesc(item.description || '');
    setNewEditAdaptType('mobility');
    setNewEditAdaptInstructions('');
    setNewEditAdaptAlt('');

    const { data } = await supabase
      .from('exercise_adaptations')
      .select('*')
      .eq('exercise_id', item.id);
    setEditingAdaptations(data || []);
  }

  async function saveCatalogExerciseEdit(e) {
    e.preventDefault();
    if (!editingCatalogItem) return;
    setBusy(true);

    const { error: updateError } = await supabase
      .from('exercise_catalog')
      .update({
        name: editExName,
        muscle_group: editExMuscle,
        media_url: editExMedia || null,
        description: editExDesc || null
      })
      .eq('id', editingCatalogItem.id);

    if (updateError) {
      alert('Erro ao atualizar exercício: ' + updateError.message);
      setBusy(false);
      return;
    }

    await supabase
      .from('exercises')
      .update({
        name: editExName,
        muscle_group: editExMuscle,
        media_url: editExMedia || null
      })
      .eq('catalog_id', editingCatalogItem.id);

    await loadCatalogItems();
    alert('Exercício atualizado com sucesso!');
    setBusy(false);
  }

  async function deleteCatalogExercise(id) {
    if (!window.confirm('Tem certeza que deseja excluir este exercício do catálogo?')) return;
    setBusy(true);
    await supabase.from('exercise_adaptations').delete().eq('exercise_id', id);
    const { error } = await supabase.from('exercise_catalog').delete().eq('id', id);
    if (error) {
      alert('Erro ao excluir exercício: ' + error.message);
    } else {
      setEditingCatalogItem(null);
      await loadCatalogItems();
    }
    setBusy(false);
  }

  async function updateExistingAdaptation(adapt) {
    setBusy(true);
    const { error } = await supabase
      .from('exercise_adaptations')
      .update({
        disability_type: adapt.disability_type,
        instructions: adapt.instructions,
        alternative_exercise: adapt.alternative_exercise || null
      })
      .eq('id', adapt.id);

    if (error) alert('Erro ao salvar adaptação: ' + error.message);
    else alert('Adaptação atualizada!');
    setBusy(false);
  }

  async function addAdaptationToEditedExercise() {
    if (!newEditAdaptInstructions.trim() || !editingCatalogItem) return;
    setBusy(true);
    const { data, error } = await supabase
      .from('exercise_adaptations')
      .insert([{
        exercise_id: editingCatalogItem.id,
        disability_type: newEditAdaptType,
        instructions: newEditAdaptInstructions,
        alternative_exercise: newEditAdaptAlt || null
      }])
      .select()
      .single();

    if (error) {
      alert('Erro ao adicionar adaptação: ' + error.message);
    } else if (data) {
      setEditingAdaptations(prev => [...prev, data]);
      setNewEditAdaptInstructions('');
      setNewEditAdaptAlt('');
    }
    setBusy(false);
  }

  async function deleteExistingAdaptation(adaptId) {
    if (!window.confirm('Excluir esta adaptação?')) return;
    setBusy(true);
    const { error } = await supabase.from('exercise_adaptations').delete().eq('id', adaptId);
    if (error) alert('Erro ao excluir: ' + error.message);
    else setEditingAdaptations(prev => prev.filter(a => a.id !== adaptId));
    setBusy(false);
  }

  // --- CARREGAR TREINOS DO ALUNO INCLUINDO O NOME DO PROFESSOR CRIADOR ---
  async function fetchWorkouts() {
    const { data } = await supabase
      .from('workouts')
      .select('*, creator:profiles!workouts_created_by_fkey(full_name)')
      .or(`user_id.eq.${user.id},user_id.is.null`)
      .order('created_at', { ascending: false });
    if (data) setWorkouts(data)
  }

  async function fetchStats() {
    const { count: wCount } = await supabase.from('workout_logs').select('*', { count: 'exact', head: true }).eq('user_id', user.id);
    setTotalWorkouts(wCount || 0);
    const { count: hCount } = await supabase.from('safety_reports').select('*', { count: 'exact', head: true }).eq('reporter_id', user.id);
    setTotalHits(hCount || 0);
  }

  async function fetchSchedule() {
    const { data: classesData } = await supabase.from('gym_classes').select('*').order('created_at');
    if (classesData) setClasses(classesData);

    const { data: bookingsData } = await supabase.from('class_bookings').select('*').eq('user_id', user.id);
    if (bookingsData) setMyBookings(bookingsData);
  }

  async function bookClass(classId) {
    setBusy(true);
    const { error } = await supabase.from('class_bookings').insert([{ user_id: user.id, class_id: classId }]);
    if (error) alert("Erro ao agendar: " + error.message);
    else {
      fetchSchedule();
      setSelectedClass(null);
    }
    setBusy(false);
  }

  async function cancelBooking(classId) {
    setBusy(true);
    const { error } = await supabase
      .from('class_bookings')
      .delete()
      .eq('class_id', classId)
      .eq('user_id', user.id);
    if (error) alert("Erro ao cancelar: " + error.message);
    else {
      fetchSchedule();
      setSelectedClass(null);
    }
    setBusy(false);
  }

  function clearFeedback() { setError(''); setMessage('') }

  async function submitEmail(e) {
    e.preventDefault(); clearFeedback(); setBusy(true)
    if (mode === 'signup') {
      const { data, error } = await supabase.auth.signUp({ email, password, options: { data: { full_name: name } } })
      if (error) setError(error.message)
      else if (data.session) { setUser(data.user); setStage('home') }
      else { setMessage('Confira seu e-mail.'); setMode('login') }
    } else {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) setError(error.message)
      else { setUser(data.user); setStage('home') }
    }
    setBusy(false)
  }

  async function signInGoogle() {
    clearFeedback(); setBusy(true)
    const { error } = await supabase.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: window.location.origin } })
    if (error) { setError(error.message); setBusy(false) }
  }

  async function signOut() {
    setBusy(true); const { error } = await supabase.auth.signOut()
    if (!error) { setUser(null); setStage('auth'); setMode('login'); setCurrentTab('home'); clearFeedback() }
    setBusy(false)
  }

  async function recoverPassword() {
    if (!email) { setError("Digite seu e-mail para recuperar a senha."); return; }
    setBusy(true);
    const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: window.location.origin });
    if (error) setError(error.message);
    else setMessage("E-mail de recuperação enviado!");
    setBusy(false);
  }

  async function saveStudentDetails(e) {
    e.preventDefault(); clearFeedback(); setBusy(true)
    const { error } = await supabase.from('student_details').upsert({
      user_id: user.id, weight: parseFloat(weight) || null, height: parseInt(height) || null,
      has_visual_disability: hasVisual, has_mobility_disability: hasMobility, has_hearing_disability: hasHearing, has_intellectual_disability: hasIntellectual
    })
    if (error) setError(error.message); else setMessage('Informações salvas!')
    setBusy(false)
  }

  async function saveWorkout(e) {
    e.preventDefault(); setBusy(true);
    const workoutData = { 
      name: newWorkoutName, 
      description: newWorkoutDesc,
      cover_url: newWorkoutCover || null
    };

    if (editingWorkoutId) {
      await supabase.from('workouts').update(workoutData).eq('id', editingWorkoutId)
    } else {
      await supabase.from('workouts').insert([{ ...workoutData, user_id: user.id, created_by: user.id }])
    }
    setNewWorkoutName(''); setNewWorkoutDesc(''); setNewWorkoutCover(''); setIsCreatingWorkout(false); setEditingWorkoutId(null);
    fetchWorkouts(); setBusy(false);
  }

  async function deleteWorkout(id) {
    if (!window.confirm("Excluir este treino?")) return;
    await supabase.from('workouts').delete().eq('id', id);
    fetchWorkouts();
  }

  async function openWorkout(workout) {
    setSelectedWorkout(workout)
    setCurrentTab('workout-details')
    setIsAddingExercise(false)
    setIsWorkoutActive(false) 
    setWorkoutTimer(0)
    setCompletedExercises([])
    const { data } = await supabase.from('exercises').select('*').eq('workout_id', workout.id)
    if (data) setExercises(data)
  }

  async function openCatalog() {
    setIsAddingExercise(true);
    if (catalogList.length === 0) {
      await loadCatalogItems();
    }
  }

  async function confirmAddExercise(e) {
    e.preventDefault(); setBusy(true);
    await supabase.from('exercises').insert([{
      workout_id: selectedWorkout.id, 
      catalog_id: selectedCatalogEx.id, 
      name: selectedCatalogEx.name, 
      muscle_group: selectedCatalogEx.muscle_group,
      media_url: selectedCatalogEx.media_url, 
      sets: parseInt(newExSets), 
      reps: newExReps, 
      rest_time: parseInt(newExRest)
    }])
    setIsAddingExercise(false); setSelectedCatalogEx(null);
    const { data } = await supabase.from('exercises').select('*').eq('workout_id', selectedWorkout.id)
    if (data) setExercises(data)
    setBusy(false);
  }

  async function openExercise(exercise) {
    setSelectedExercise(exercise); setShowAdaptation(false); setExpandedAdaptation(null)
    if (exercise.catalog_id) {
      const { data } = await supabase.from('exercise_adaptations').select('*').eq('exercise_id', exercise.catalog_id)
      if (data) setAdaptations(data)
    } else {
      setAdaptations([])
    }
  }

  function toggleExerciseCheck(exId) {
    setCompletedExercises(prev => prev.includes(exId) ? prev.filter(id => id !== exId) : [...prev, exId]);
  }

  async function finishWorkout() {
    if (!window.confirm("Deseja finalizar este treino?")) return;
    setBusy(true);
    const { error } = await supabase.from('workout_logs').insert([{ user_id: user.id, workout_id: selectedWorkout.id }]);
    if (error) alert("Erro: " + error.message);
    else {
      alert("Treino concluído! Bom trabalho.");
      setIsWorkoutActive(false); setCurrentTab('home'); fetchStats();
    }
    setBusy(false);
  }

  async function submitOccurrence(e) {
    e.preventDefault(); clearFeedback(); setBusy(true)
    const { error } = await supabase.from('safety_reports').insert([{ reporter_id: user.id, category: occurrenceCategory, description: occurrenceDesc, location_description: occurrenceLocation }])
    if (error) setError(error.message)
    else {
      setMessage('Ocorrência registrada com sucesso!')
      setOccurrenceDesc(''); setOccurrenceLocation('')
      setTimeout(() => { setCurrentTab('home'); clearFeedback() }, 2000)
    }
    setBusy(false)
  }

  const formatTime = (totalSeconds) => {
    const h = Math.floor(totalSeconds / 3600).toString().padStart(2, '0');
    const m = Math.floor((totalSeconds % 3600) / 60).toString().padStart(2, '0');
    const s = (totalSeconds % 60).toString().padStart(2, '0');
    return `${h}:${m}:${s}`;
  }

  const formatCurrency = (val) => {
    const num = parseFloat(val) || 0;
    return num.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  };

  const getCategoryLabel = (cat) => {
    const map = {
      equipment: 'Equipamento Danificado',
      injury: 'Acidente / Lesão',
      accessibility: 'Barreira de Acessibilidade',
      harassment: 'Assédio',
      conduct: 'Conduta Inadequada',
      other: 'Outro'
    };
    return map[cat] || cat;
  };

  const getStatusLabel = (st) => {
    if (st === 'in_review') return 'Em Análise';
    if (st === 'resolved') return 'Resolvida';
    return 'Aberta';
  };

  const getStatusColor = (st) => {
    if (st === 'in_review') return '#f5b041';
    if (st === 'resolved') return 'var(--accent)';
    return '#ff6b6b';
  };

  const renderDisabilityBadges = (details) => {
    if (!details) return <span style={{ fontSize: '11px', color: 'var(--muted)' }}>Sem necessidades específicas registradas</span>;
    const tags = [];
    if (details.has_mobility_disability) tags.push('♿ Mobilidade');
    if (details.has_visual_disability) tags.push('👁️ Visual');
    if (details.has_hearing_disability) tags.push('👂 Auditiva');
    if (details.has_intellectual_disability) tags.push('🧠 Intelectual');
    if (tags.length === 0) return <span style={{ fontSize: '11px', color: 'var(--muted)' }}>Sem necessidades específicas</span>;
    return (
      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginTop: '6px' }}>
        {tags.map(t => (
          <span key={t} style={{ background: 'color-mix(in srgb, var(--accent) 14%, transparent)', color: 'var(--accent)', fontSize: '11px', fontWeight: 'bold', padding: '3px 8px', borderRadius: '6px' }}>
            {t}
          </span>
        ))}
      </div>
    );
  };

  const firstName = profile?.full_name?.split(' ')[0] || user?.user_metadata?.full_name?.split(' ')[0] || user?.email?.split('@')[0] || 'por aqui'
  const userAvatar = profile?.avatar_url || user?.user_metadata?.avatar_url

  if (stage === 'splash') return (
    <main className="splash-screen">
      <div className="splash-orbit orbit-one" /><div className="splash-orbit orbit-two" />
      <div className="brand-lockup splash-lockup"><span className="brand-symbol"><span /><span /><span /></span><span className="brand-word">INCLUA<span className="brand-period">.</span></span></div>
      <p className="splash-tagline">MOVIMENTO É PARA TODO MUNDO.</p>
      <div className="splash-bottom">
        <span className="loading-line"><i /></span>
        <span>CARREGANDO</span>
      </div>
    </main>
  )

  if (stage === 'auth') return (
    <main className="auth-layout">
      <section className="auth-showcase">
        <div className="showcase-glow" />
        <header className="showcase-header"><Brand /></header>
        <div className="showcase-copy">
          <h1>Seu movimento.<br /><em>Seu espaço.</em></h1>
        </div>
      </section>

      <section className="auth-panel">
        <div className="mobile-auth-header">
          <Brand />
          <div className="mobile-auth-text">
            <h1>Seu movimento.<br /><em>Seu espaço.</em></h1>
            <p>Mais segurança, acessibilidade e inclusão na sua academia.</p>
          </div>
        </div>

        <div className="auth-card">
          <button className="google-signin" onClick={signInGoogle} disabled={busy}>
            <GoogleMark /> Continuar com Google
          </button>
          
          <div className="auth-divider"><span />OU<span /></div>

          <form className="auth-form" onSubmit={submitEmail}>
            {mode === 'signup' && <input value={name} onChange={e=>setName(e.target.value)} placeholder="Nome completo" required />}
            <input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="E-mail" required />
            <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Senha" required />
            {error && <div className="feedback feedback-error">{error}</div>}
            {message && <div className="feedback feedback-success">{message}</div>}
            <button className="submit-button" type="submit">{mode === 'signup' ? 'Criar conta' : 'Entrar'}</button>
          </form>

          <div className="auth-links">
            <button onClick={() => setMode(mode === 'signup' ? 'login' : 'signup')}>
              {mode === 'signup' ? 'Já tenho conta' : 'Criar conta'}
            </button>
            <button onClick={recoverPassword}>Recuperar senha</button>
          </div>
        </div>

        <div className="mobile-auth-footer">
          <button className="accessibility-btn"><span>♿</span> Acessibilidade</button>
        </div>
      </section>
    </main>
  )

  return (
    <div className="app-layout">
      <aside className="sidebar-nav">
        <Brand />
        <NavItems currentTab={currentTab} setCurrentTab={setCurrentTab} role={profile?.role} isSidebar={true} clearFeedback={clearFeedback} />
      </aside>

      <main className="app-main-content">
        {!isWorkoutActive && (
          <header className="welcome-header" style={{ height: '70px', marginBottom: '20px' }}>
            <div className="mobile-brand"><Brand /></div>
            <div className="welcome-actions" style={{ marginLeft: 'auto' }}>
              <button className="theme-toggle" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>{theme === 'dark' ? '☼' : '☾'}</button>
              <button className="profile-chip" onClick={() => { clearFeedback(); setCurrentTab('profile'); }}>
                {userAvatar ? <img src={userAvatar} alt="" style={{ objectFit: 'cover' }} /> : <span className="profile-initial">{firstName[0]}</span>}
                <span>{firstName}</span>
              </button>
            </div>
          </header>
        )}

        {/* ==================== 1. PAINEL EXCLUSIVO DO ADMIN ==================== */}
        {isAdmin && currentTab === 'admin-dashboard' && (
          <section>
            <div className="dashboard-greeting" style={{ marginBottom: '25px' }}>
              <div className="welcome-kicker"><i /> PAINEL ADMINISTRATIVO</div>
              <h1>Olá, <em>{firstName}.</em></h1>
              <p className="welcome-lead">Visão executiva de alunos, equipe, folha salarial e segurança.</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '15px', marginBottom: '30px' }}>
              <div onClick={() => { setPeopleSubTab('students'); setCurrentTab('admin-people'); }} style={{ background: 'var(--panel)', border: '1px solid var(--line)', borderRadius: '14px', padding: '20px', cursor: 'pointer' }}>
                <span style={{ fontSize: '12px', color: 'var(--muted)', display: 'block', marginBottom: '8px' }}>Alunos Ativos</span>
                <strong style={{ fontSize: '30px', color: 'var(--text)' }}>{adminStats.students}</strong>
              </div>

              <div onClick={() => { setPeopleSubTab('employees'); setCurrentTab('admin-people'); }} style={{ background: 'var(--panel)', border: '1px solid var(--line)', borderRadius: '14px', padding: '20px', cursor: 'pointer' }}>
                <span style={{ fontSize: '12px', color: 'var(--muted)', display: 'block', marginBottom: '8px' }}>Equipe / Funcionários</span>
                <strong style={{ fontSize: '30px', color: 'var(--text)' }}>{adminStats.employees}</strong>
                <span style={{ fontSize: '11px', color: 'var(--accent)', display: 'block', marginTop: '4px' }}>
                  Folha: {formatCurrency(adminStats.payrollTotal)}
                </span>
              </div>

              <div onClick={() => setCurrentTab('admin-reports')} style={{ background: 'var(--panel)', border: '1px solid var(--accent)', borderRadius: '14px', padding: '20px', cursor: 'pointer' }}>
                <span style={{ fontSize: '12px', color: 'var(--muted)', display: 'block', marginBottom: '8px' }}>Ocorrências Abertas</span>
                <strong style={{ fontSize: '30px', color: 'var(--accent)' }}>{adminStats.openReports}</strong>
              </div>

              <div onClick={() => setCurrentTab('schedule')} style={{ background: 'var(--panel)', border: '1px solid var(--line)', borderRadius: '14px', padding: '20px', cursor: 'pointer' }}>
                <span style={{ fontSize: '12px', color: 'var(--muted)', display: 'block', marginBottom: '8px' }}>Aulas na Agenda</span>
                <strong style={{ fontSize: '30px', color: 'var(--text)' }}>{adminStats.activeClasses}</strong>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
              <h3 style={{ margin: 0 }}>Ocorrências Recentes</h3>
              <button onClick={() => setCurrentTab('admin-reports')} style={{ background: 'transparent', border: 'none', color: 'var(--accent)', fontSize: '13px', cursor: 'pointer', fontWeight: 'bold' }}>
                Ver todas →
              </button>
            </div>

            {allReports.length > 0 ? allReports.slice(0, 4).map(rep => (
              <div
                key={rep.id}
                onClick={() => {
                  setSelectedReport(rep);
                  setStaffNotes(rep.staff_notes || '');
                  setCurrentTab('admin-reports');
                }}
                style={{ background: 'var(--panel)', border: '1px solid var(--line)', borderRadius: '12px', padding: '16px', marginBottom: '12px', cursor: 'pointer' }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <span style={{ fontSize: '12px', fontWeight: 'bold', color: 'var(--accent)', textTransform: 'uppercase' }}>
                    {getCategoryLabel(rep.category)}
                  </span>
                  <span style={{ fontSize: '11px', fontWeight: 'bold', padding: '4px 10px', borderRadius: '20px', background: 'var(--panel-2)', color: getStatusColor(rep.status) }}>
                    {getStatusLabel(rep.status)}
                  </span>
                </div>
                <p style={{ margin: '0 0 8px', fontSize: '14px', color: 'var(--text)' }}>{rep.description}</p>
                <div style={{ fontSize: '12px', color: 'var(--muted)' }}>
                  Local: {rep.location_description || 'Não informado'} • {rep.is_anonymous_to_staff ? 'Relato Anônimo' : (rep.reporter?.full_name || 'Aluno')}
                </div>
              </div>
            )) : (
              <p style={{ color: 'var(--muted)' }}>Nenhuma ocorrência registrada até o momento.</p>
            )}
          </section>
        )}

        {/* ==================== 2. PAINEL OPERACIONAL DO FUNCIONÁRIO (EMPLOYEE) ==================== */}
        {isEmployee && currentTab === 'emp-dashboard' && (
          <section>
            <div className="dashboard-greeting" style={{ marginBottom: '25px' }}>
              <div className="welcome-kicker"><i /> ÁREA DO COLABORADOR • {myStaffInfo?.job_title?.toUpperCase() || 'EQUIPE'}</div>
              <h1>Bom turno, <em>{firstName}.</em></h1>
              <p className="welcome-lead">Acompanhe os alunos, turmas e alertas de acessibilidade do salão.</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '15px', marginBottom: '28px' }}>
              <div onClick={() => setCurrentTab('emp-students')} style={{ background: 'var(--panel)', border: '1px solid var(--line)', borderRadius: '14px', padding: '20px', cursor: 'pointer' }}>
                <span style={{ fontSize: '12px', color: 'var(--muted)', display: 'block', marginBottom: '8px' }}>Alunos Cadastrados</span>
                <strong style={{ fontSize: '30px', color: 'var(--text)' }}>{adminStats.students}</strong>
                <span style={{ fontSize: '11px', color: 'var(--accent)', display: 'block', marginTop: '4px' }}>Prescrever treinos →</span>
              </div>

              <div onClick={() => setCurrentTab('admin-reports')} style={{ background: 'var(--panel)', border: '1px solid var(--accent)', borderRadius: '14px', padding: '20px', cursor: 'pointer' }}>
                <span style={{ fontSize: '12px', color: 'var(--muted)', display: 'block', marginBottom: '8px' }}>Alertas no Salão</span>
                <strong style={{ fontSize: '30px', color: 'var(--accent)' }}>{adminStats.openReports}</strong>
                <span style={{ fontSize: '11px', color: 'var(--muted)', display: 'block', marginTop: '4px' }}>Verificar ocorrências →</span>
              </div>

              <div onClick={() => setCurrentTab('schedule')} style={{ background: 'var(--panel)', border: '1px solid var(--line)', borderRadius: '14px', padding: '20px', cursor: 'pointer' }}>
                <span style={{ fontSize: '12px', color: 'var(--muted)', display: 'block', marginBottom: '8px' }}>Turmas Ativas</span>
                <strong style={{ fontSize: '30px', color: 'var(--text)' }}>{adminStats.activeClasses}</strong>
                <span style={{ fontSize: '11px', color: 'var(--muted)', display: 'block', marginTop: '4px' }}>Ver chamada/inscritos →</span>
              </div>
            </div>

            <h3 style={{ margin: '0 0 12px' }}>Ações Rápidas</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '12px', marginBottom: '28px' }}>
              <button
                type="button"
                onClick={() => setCurrentTab('emp-students')}
                style={{ background: 'var(--panel)', border: '1px solid var(--line)', borderRadius: '12px', padding: '16px', textAlign: 'left', cursor: 'pointer', color: 'var(--text)' }}
              >
                <strong style={{ display: 'block', color: 'var(--accent)', fontSize: '14px', marginBottom: '4px' }}>🏋️ Montar Treino para Aluno</strong>
                <span style={{ fontSize: '12px', color: 'var(--muted)' }}>Consulte deficiências e prescreva séries adaptadas.</span>
              </button>

              <button
                type="button"
                onClick={() => { setAdminManageTab('catalog-edit'); setCurrentTab('admin-manage'); }}
                style={{ background: 'var(--panel)', border: '1px solid var(--line)', borderRadius: '12px', padding: '16px', textAlign: 'left', cursor: 'pointer', color: 'var(--text)' }}
              >
                <strong style={{ display: 'block', color: 'var(--accent)', fontSize: '14px', marginBottom: '4px' }}>♿ Catálogo & Adaptações</strong>
                <span style={{ fontSize: '12px', color: 'var(--muted)' }}>Adicione exercícios e instruções de acessibilidade.</span>
              </button>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <h3 style={{ margin: 0 }}>Ocorrências Pendentes</h3>
              <button onClick={() => setCurrentTab('admin-reports')} style={{ background: 'transparent', border: 'none', color: 'var(--accent)', fontSize: '13px', cursor: 'pointer', fontWeight: 'bold' }}>
                Gerenciar →
              </button>
            </div>

            {allReports.filter(r => r.status !== 'resolved').slice(0, 3).map(rep => (
              <div
                key={rep.id}
                onClick={() => {
                  setSelectedReport(rep);
                  setStaffNotes(rep.staff_notes || '');
                  setCurrentTab('admin-reports');
                }}
                style={{ background: 'var(--panel)', border: '1px solid var(--line)', borderRadius: '12px', padding: '16px', marginBottom: '10px', cursor: 'pointer' }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                  <span style={{ fontSize: '12px', fontWeight: 'bold', color: 'var(--accent)' }}>{getCategoryLabel(rep.category).toUpperCase()}</span>
                  <span style={{ fontSize: '11px', color: getStatusColor(rep.status), fontWeight: 'bold' }}>{getStatusLabel(rep.status)}</span>
                </div>
                <p style={{ margin: '0 0 6px', fontSize: '14px' }}>{rep.description}</p>
                <span style={{ fontSize: '12px', color: 'var(--muted)' }}>Local: {rep.location_description || 'Não informado'}</span>
              </div>
            ))}
          </section>
        )}

        {/* ==================== 3. ABA PESSOAS (ADMIN: ALUNOS + FUNCIONÁRIOS/SALÁRIO) ==================== */}
        {isAdmin && currentTab === 'admin-people' && (
          <section style={{ maxWidth: '760px' }}>
            <div style={{ marginBottom: '20px' }}>
              <h1 style={{ fontSize: '30px', margin: 0 }}>Gestão de <em style={{ color: 'var(--accent)' }}>Pessoas.</em></h1>
              <p style={{ color: 'var(--muted)', margin: '5px 0 0' }}>Administre alunos, cadastre funcionários com acesso e gerencie salários.</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', background: 'var(--panel)', padding: '6px', borderRadius: '12px', border: '1px solid var(--line)', marginBottom: '24px' }}>
              <button
                type="button"
                onClick={() => { setPeopleSubTab('students'); clearFeedback(); }}
                style={{
                  padding: '11px',
                  borderRadius: '8px',
                  border: 'none',
                  background: peopleSubTab === 'students' ? 'var(--accent)' : 'transparent',
                  color: peopleSubTab === 'students' ? 'var(--accent-ink)' : 'var(--text)',
                  fontWeight: 'bold',
                  fontSize: '13px',
                  cursor: 'pointer'
                }}
              >
                Alunos ({studentsList.length})
              </button>
              <button
                type="button"
                onClick={() => { setPeopleSubTab('employees'); clearFeedback(); }}
                style={{
                  padding: '11px',
                  borderRadius: '8px',
                  border: 'none',
                  background: peopleSubTab === 'employees' ? 'var(--accent)' : 'transparent',
                  color: peopleSubTab === 'employees' ? 'var(--accent-ink)' : 'var(--text)',
                  fontWeight: 'bold',
                  fontSize: '13px',
                  cursor: 'pointer'
                }}
              >
                Funcionários ({employeesList.length})
              </button>
            </div>

            {peopleSubTab === 'students' && (
              <div>
                <input
                  type="text"
                  value={peopleSearch}
                  onChange={e => setPeopleSearch(e.target.value)}
                  placeholder="Buscar aluno por nome..."
                  style={{ width: '100%', height: '46px', borderRadius: '10px', padding: '0 14px', background: 'var(--field)', color: 'var(--text)', border: '1px solid var(--line)', marginBottom: '16px' }}
                />

                {studentsList
                  .filter(st => (st.full_name || '').toLowerCase().includes(peopleSearch.toLowerCase()))
                  .map(st => (
                    <div key={st.id} style={{ background: 'var(--panel)', border: '1px solid var(--line)', borderRadius: '12px', padding: '16px', marginBottom: '12px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px' }}>
                        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                          {st.avatar_url ? (
                            <img src={st.avatar_url} alt="" style={{ width: '44px', height: '44px', borderRadius: '50%', objectFit: 'cover' }} />
                          ) : (
                            <div className="profile-initial" style={{ width: '44px', height: '44px', fontSize: '16px' }}>{(st.full_name || 'A')[0]}</div>
                          )}
                          <div>
                            <h4 style={{ margin: 0, fontSize: '16px' }}>{st.full_name || 'Aluno sem nome'}</h4>
                            <div style={{ fontSize: '12px', color: 'var(--muted)', marginTop: '4px' }}>
                              {st.details?.weight ? `Peso: ${st.details.weight} kg` : 'Peso não inf.'} • {st.details?.height ? `Altura: ${st.details.height} cm` : 'Altura não inf.'}
                            </div>
                            {renderDisabilityBadges(st.details)}
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => openStudentPrescription(st)}
                          style={{ padding: '8px 14px', borderRadius: '8px', background: 'var(--accent)', color: 'var(--accent-ink)', border: 'none', fontWeight: 'bold', fontSize: '12px', cursor: 'pointer', whiteSpace: 'nowrap' }}
                        >
                          Prescrever Treino
                        </button>
                      </div>
                    </div>
                  ))}
              </div>
            )}

            {peopleSubTab === 'employees' && (
              <div>
                <div style={{ background: 'var(--panel)', border: '1px solid var(--line)', borderRadius: '14px', padding: '20px', marginBottom: '26px' }}>
                  <h3 style={{ margin: '0 0 14px', fontSize: '18px', color: 'var(--accent)' }}>+ Cadastrar Novo Funcionário</h3>
                  <form onSubmit={handleCreateEmployee} className="auth-form">
                    <label>
                      Nome Completo
                      <input value={empFullName} onChange={e => setEmpFullName(e.target.value)} placeholder="Ex: Mariana Silva" required />
                    </label>

                    <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                      <label style={{ flex: 1, minWidth: '200px' }}>
                        E-mail de Acesso
                        <input type="email" value={empEmail} onChange={e => setEmpEmail(e.target.value)} placeholder="mariana@inclua.com" required />
                      </label>
                      <label style={{ flex: 1, minWidth: '180px' }}>
                        Senha Inicial
                        <input type="password" value={empPassword} onChange={e => setEmpPassword(e.target.value)} placeholder="Mínimo 6 caracteres" required />
                      </label>
                    </div>

                    <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                      <label style={{ flex: 1, minWidth: '180px' }}>
                        Cargo / Função
                        <select
                          value={empJobTitle}
                          onChange={e => setEmpJobTitle(e.target.value)}
                          style={{ height: '50px', borderRadius: '10px', padding: '0 14px', background: 'var(--field)', color: 'var(--text)', border: '1px solid var(--line)', outline: 'none', fontSize: '14px' }}
                        >
                          <option value="Instrutor(a)">Instrutor(a)</option>
                          <option value="Personal Adaptado">Personal Adaptado</option>
                          <option value="Fisioterapeuta">Fisioterapeuta</option>
                          <option value="Recepcionista">Recepcionista</option>
                          <option value="Manutenção / Apoio">Manutenção / Apoio</option>
                        </select>
                      </label>

                      <label style={{ flex: 1, minWidth: '160px' }}>
                        Salário Mensal (R$)
                        <input
                          type="number"
                          step="0.01"
                          min="0"
                          value={empSalary}
                          onChange={e => setEmpSalary(e.target.value)}
                          placeholder="Ex: 2800.00"
                          required
                        />
                      </label>
                    </div>

                    {error && <div className="feedback feedback-error">{error}</div>}
                    {message && <div className="feedback feedback-success">{message}</div>}

                    <button type="submit" disabled={busy} className="submit-button">
                      Cadastrar Funcionário
                    </button>
                  </form>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <h3 style={{ margin: 0 }}>Equipe Cadastrada</h3>
                  <span style={{ fontSize: '13px', color: 'var(--accent)', fontWeight: 'bold' }}>
                    Folha Total: {formatCurrency(adminStats.payrollTotal)}
                  </span>
                </div>

                {employeesList.length > 0 ? employeesList.map(emp => (
                  <div key={emp.id} style={{ background: 'var(--panel)', border: '1px solid var(--line)', borderRadius: '12px', padding: '16px', marginBottom: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
                    <div>
                      <h4 style={{ margin: 0, fontSize: '16px' }}>{emp.full_name || 'Colaborador'}</h4>
                      <span style={{ fontSize: '12px', color: 'var(--accent)', display: 'block', marginTop: '3px' }}>
                        {emp.staff?.job_title || 'Instrutor(a)'}
                      </span>
                      <strong style={{ fontSize: '14px', color: 'var(--text)', display: 'block', marginTop: '6px' }}>
                        Salário: {formatCurrency(emp.staff?.salary)}
                      </strong>
                    </div>

                    <button
                      type="button"
                      onClick={() => openEditEmployeeModal(emp)}
                      style={{ padding: '8px 14px', borderRadius: '8px', background: 'var(--panel-2)', border: '1px solid var(--line)', color: 'var(--text)', fontSize: '12px', fontWeight: 'bold', cursor: 'pointer' }}
                    >
                      Editar / Salário
                    </button>
                  </div>
                )) : (
                  <p style={{ color: 'var(--muted)' }}>Nenhum funcionário cadastrado ainda.</p>
                )}
              </div>
            )}

            {editingEmployee && (
              <div className="adaptation-overlay" onClick={() => setEditingEmployee(null)}>
                <div className="adaptation-content" onClick={e => e.stopPropagation()}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
                    <h2 style={{ margin: 0, fontSize: '20px' }}>Editar Colaborador</h2>
                    <button onClick={() => setEditingEmployee(null)} style={{ background: 'transparent', border: 'none', color: 'var(--muted)', fontSize: '20px', cursor: 'pointer' }}>✕</button>
                  </div>

                  <form onSubmit={saveEmployeeEdit} className="auth-form">
                    <label>
                      Nome Completo
                      <input value={editEmpName} onChange={e => setEditEmpName(e.target.value)} required />
                    </label>

                    <label>
                      Cargo / Função
                      <select
                        value={editEmpJobTitle}
                        onChange={e => setEditEmpJobTitle(e.target.value)}
                        style={{ height: '50px', borderRadius: '10px', padding: '0 14px', background: 'var(--field)', color: 'var(--text)', border: '1px solid var(--line)', outline: 'none', fontSize: '14px' }}
                      >
                        <option value="Instrutor(a)">Instrutor(a)</option>
                        <option value="Personal Adaptado">Personal Adaptado</option>
                        <option value="Fisioterapeuta">Fisioterapeuta</option>
                        <option value="Recepcionista">Recepcionista</option>
                        <option value="Manutenção / Apoio">Manutenção / Apoio</option>
                      </select>
                    </label>

                    <label>
                      Salário Mensal (R$)
                      <input type="number" step="0.01" min="0" value={editEmpSalary} onChange={e => setEditEmpSalary(e.target.value)} required />
                    </label>

                    <div style={{ display: 'flex', gap: '10px', marginTop: '8px' }}>
                      <button type="submit" disabled={busy} className="submit-button" style={{ flex: 2 }}>
                        Salvar Alterações
                      </button>
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => demoteEmployeeToStudent(editingEmployee)}
                        className="submit-button"
                        style={{ flex: 1, background: 'transparent', border: '1px solid var(--danger)', color: 'var(--danger)', fontSize: '12px' }}
                      >
                        Remover Cargo
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </section>
        )}

        {/* ==================== 4. ABA ALUNOS & TREINOS DO EMPLOYEE ==================== */}
        {isEmployee && currentTab === 'emp-students' && (
          <section style={{ maxWidth: '760px' }}>
            <div style={{ marginBottom: '20px' }}>
              <h1 style={{ fontSize: '30px', margin: 0 }}>Alunos & <em style={{ color: 'var(--accent)' }}>Treinos.</em></h1>
              <p style={{ color: 'var(--muted)', margin: '5px 0 0' }}>Visualize o perfil de acessibilidade dos alunos e monte treinos adaptados.</p>
            </div>

            <input
              type="text"
              value={peopleSearch}
              onChange={e => setPeopleSearch(e.target.value)}
              placeholder="Buscar aluno pelo nome..."
              style={{ width: '100%', height: '46px', borderRadius: '10px', padding: '0 14px', background: 'var(--field)', color: 'var(--text)', border: '1px solid var(--line)', marginBottom: '16px' }}
            />

            {studentsList
              .filter(st => (st.full_name || '').toLowerCase().includes(peopleSearch.toLowerCase()))
              .map(st => (
                <div key={st.id} style={{ background: 'var(--panel)', border: '1px solid var(--line)', borderRadius: '12px', padding: '16px', marginBottom: '12px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px' }}>
                    <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                      {st.avatar_url ? (
                        <img src={st.avatar_url} alt="" style={{ width: '44px', height: '44px', borderRadius: '50%', objectFit: 'cover' }} />
                      ) : (
                        <div className="profile-initial" style={{ width: '44px', height: '44px', fontSize: '16px' }}>{(st.full_name || 'A')[0]}</div>
                      )}
                      <div>
                        <h4 style={{ margin: 0, fontSize: '16px' }}>{st.full_name || 'Aluno sem nome'}</h4>
                        <div style={{ fontSize: '12px', color: 'var(--muted)', marginTop: '4px' }}>
                          {st.details?.weight ? `Peso: ${st.details.weight} kg` : 'Peso não inf.'} • {st.details?.height ? `Altura: ${st.details.height} cm` : 'Altura não inf.'}
                        </div>
                        {renderDisabilityBadges(st.details)}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => openStudentPrescription(st)}
                      style={{ padding: '8px 14px', borderRadius: '8px', background: 'var(--accent)', color: 'var(--accent-ink)', border: 'none', fontWeight: 'bold', fontSize: '12px', cursor: 'pointer', whiteSpace: 'nowrap' }}
                    >
                      Gerenciar Treinos
                    </button>
                  </div>
                </div>
              ))}
          </section>
        )}

        {/* ==================== MODAL COMPARTILHADO: PRESCREVER TREINO PARA ALUNO (ADMIN & EMPLOYEE) ==================== */}
        {isStaff && prescribingStudent && (
          <div className="adaptation-overlay" onClick={() => setPrescribingStudent(null)}>
            <div className="adaptation-content" onClick={e => e.stopPropagation()} style={{ maxHeight: '88vh', overflowY: 'auto' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                <div>
                  <h2 style={{ margin: 0, fontSize: '20px' }}>Treinos de {prescribingStudent.full_name || 'Aluno'}</h2>
                  {renderDisabilityBadges(prescribingStudent.details)}
                </div>
                <button onClick={() => setPrescribingStudent(null)} style={{ background: 'transparent', border: 'none', color: 'var(--muted)', fontSize: '20px', cursor: 'pointer' }}>✕</button>
              </div>

              <form onSubmit={createWorkoutForStudent} style={{ background: 'var(--panel-2)', padding: '14px', borderRadius: '10px', border: '1px solid var(--line)', marginBottom: '18px' }}>
                <h4 style={{ margin: '0 0 10px', fontSize: '14px', color: 'var(--accent)' }}>+ Nova Ficha de Treino (Assinada por {profile?.full_name || firstName})</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <input
                    value={prescWorkoutName}
                    onChange={e => setPrescWorkoutName(e.target.value)}
                    placeholder="Nome do treino (Ex: Treino A - Superior Adaptado)"
                    required
                    style={{ height: '42px', borderRadius: '8px', padding: '0 12px', background: 'var(--field)', color: 'var(--text)', border: '1px solid var(--line)' }}
                  />
                  <input
                    value={prescWorkoutDesc}
                    onChange={e => setPrescWorkoutDesc(e.target.value)}
                    placeholder="Observação / Foco (Ex: Apoio lombar, 40 min)"
                    required
                    style={{ height: '42px', borderRadius: '8px', padding: '0 12px', background: 'var(--field)', color: 'var(--text)', border: '1px solid var(--line)' }}
                  />
                  <button type="submit" disabled={busy} className="submit-button" style={{ height: '42px', fontSize: '13px', margin: 0 }}>
                    Criar Ficha
                  </button>
                </div>
              </form>

              <h4 style={{ margin: '0 0 10px', fontSize: '14px' }}>Fichas do Aluno ({studentWorkoutsList.length})</h4>
              <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '10px', marginBottom: '14px' }}>
                {studentWorkoutsList.map(w => (
                  <button
                    key={w.id}
                    type="button"
                    onClick={() => selectPrescribedWorkout(w)}
                    style={{
                      padding: '8px 14px',
                      borderRadius: '10px',
                      border: '1px solid',
                      borderColor: prescSelectedWorkout?.id === w.id ? 'var(--accent)' : 'var(--line)',
                      background: prescSelectedWorkout?.id === w.id ? 'var(--accent)' : 'var(--panel-2)',
                      color: prescSelectedWorkout?.id === w.id ? 'var(--accent-ink)' : 'var(--text)',
                      fontSize: '12px',
                      fontWeight: 'bold',
                      cursor: 'pointer',
                      whiteSpace: 'nowrap'
                    }}
                  >
                    {w.name}
                  </button>
                ))}
              </div>

              {prescSelectedWorkout && (
                <div style={{ borderTop: '1px solid var(--line)', paddingTop: '14px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                    <div>
                      <h4 style={{ margin: 0, color: 'var(--accent)' }}>
                        Exercícios em "{prescSelectedWorkout.name}"
                      </h4>
                      {prescSelectedWorkout.creator?.full_name && (
                        <span style={{ fontSize: '11px', color: 'var(--muted)' }}>
                          Criado por: {prescSelectedWorkout.creator.full_name}
                        </span>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => deletePrescribedWorkout(prescSelectedWorkout.id)}
                      style={{ background: 'transparent', border: '1px solid var(--danger)', color: 'var(--danger)', borderRadius: '6px', padding: '4px 10px', fontSize: '11px', cursor: 'pointer' }}
                    >
                      Excluir Ficha
                    </button>
                  </div>

                  <form onSubmit={addExerciseToPrescribedWorkout} style={{ background: 'var(--panel)', padding: '12px', borderRadius: '10px', border: '1px solid var(--line)', marginBottom: '14px' }}>
                    <select
                      value={prescCatalogId}
                      onChange={e => setPrescCatalogId(e.target.value)}
                      style={{ width: '100%', height: '42px', borderRadius: '8px', padding: '0 10px', background: 'var(--field)', color: 'var(--text)', border: '1px solid var(--line)', marginBottom: '8px' }}
                    >
                      {catalogList.map(c => (
                        <option key={c.id} value={c.id}>{c.name} ({c.muscle_group})</option>
                      ))}
                    </select>

                    <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
                      <input type="number" min="1" value={prescSets} onChange={e => setPrescSets(e.target.value)} placeholder="Séries" style={{ flex: 1, height: '40px', borderRadius: '8px', padding: '0 10px', background: 'var(--field)', color: 'var(--text)', border: '1px solid var(--line)' }} />
                      <input value={prescReps} onChange={e => setPrescReps(e.target.value)} placeholder="Repetições" style={{ flex: 2, height: '40px', borderRadius: '8px', padding: '0 10px', background: 'var(--field)', color: 'var(--text)', border: '1px solid var(--line)' }} />
                      <input type="number" min="0" value={prescRest} onChange={e => setPrescRest(e.target.value)} placeholder="Desc(s)" style={{ flex: 1, height: '40px', borderRadius: '8px', padding: '0 10px', background: 'var(--field)', color: 'var(--text)', border: '1px solid var(--line)' }} />
                    </div>

                    <button type="submit" disabled={busy} className="submit-button" style={{ height: '40px', fontSize: '13px', margin: 0 }}>
                      + Adicionar Exercício na Ficha
                    </button>
                  </form>

                  {prescExercises.length > 0 ? prescExercises.map(ex => (
                    <div key={ex.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--panel-2)', padding: '10px 12px', borderRadius: '8px', marginBottom: '8px' }}>
                      <div>
                        <strong style={{ fontSize: '13px', display: 'block' }}>{ex.name}</strong>
                        <span style={{ fontSize: '11px', color: 'var(--muted)' }}>{ex.sets} séries • {ex.reps} • {ex.rest_time}s descanso</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeExerciseFromPrescribedWorkout(ex.id)}
                        style={{ background: 'transparent', border: 'none', color: 'var(--danger)', fontSize: '12px', cursor: 'pointer' }}
                      >
                        Remover
                      </button>
                    </div>
                  )) : (
                    <p style={{ fontSize: '12px', color: 'var(--muted)' }}>Nenhum exercício adicionado nesta ficha ainda.</p>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ==================== 5. GESTÃO DE OCORRÊNCIAS (ADMIN & EMPLOYEE) ==================== */}
        {isStaff && currentTab === 'admin-reports' && (
          <section>
            <div style={{ marginBottom: '20px' }}>
              <h1 style={{ fontSize: '30px', margin: 0 }}>Gestão de <em style={{ color: 'var(--accent)' }}>Ocorrências.</em></h1>
              <p style={{ color: 'var(--muted)', margin: '5px 0 0' }}>Clique em uma ocorrência para visualizar detalhes e atualizar o status.</p>
            </div>

            <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '15px', marginBottom: '15px' }}>
              {[
                { id: 'all', label: 'Todas' },
                { id: 'open', label: 'Abertas' },
                { id: 'in_review', label: 'Em Análise' },
                { id: 'resolved', label: 'Resolvidas' }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setReportFilter(tab.id)}
                  style={{
                    padding: '6px 14px',
                    borderRadius: '20px',
                    border: '1px solid',
                    background: reportFilter === tab.id ? 'var(--accent)' : 'transparent',
                    color: reportFilter === tab.id ? 'var(--accent-ink)' : 'var(--text)',
                    borderColor: reportFilter === tab.id ? 'var(--accent)' : 'var(--line)',
                    fontSize: '12px',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    whiteSpace: 'nowrap'
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {allReports
              .filter(r => reportFilter === 'all' || r.status === reportFilter)
              .map(rep => (
                <div
                  key={rep.id}
                  onClick={() => {
                    setSelectedReport(rep);
                    setStaffNotes(rep.staff_notes || '');
                  }}
                  style={{
                    background: 'var(--panel)',
                    border: selectedReport?.id === rep.id ? '1px solid var(--accent)' : '1px solid var(--line)',
                    borderRadius: '12px',
                    padding: '16px',
                    marginBottom: '12px',
                    cursor: 'pointer'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <span style={{ fontSize: '12px', fontWeight: 'bold', color: 'var(--accent)', textTransform: 'uppercase' }}>
                      {getCategoryLabel(rep.category)}
                    </span>
                    <span style={{ fontSize: '11px', fontWeight: 'bold', padding: '4px 10px', borderRadius: '20px', background: 'var(--panel-2)', color: getStatusColor(rep.status) }}>
                      {getStatusLabel(rep.status)}
                    </span>
                  </div>
                  <p style={{ margin: '0 0 8px', fontSize: '14px' }}>{rep.description}</p>
                  <div style={{ fontSize: '12px', color: 'var(--muted)' }}>
                    Local: {rep.location_description || 'Não informado'} • Por: {rep.is_anonymous_to_staff ? 'Anônimo' : (rep.reporter?.full_name || 'Aluno')}
                  </div>
                </div>
              ))}

            {selectedReport && (
              <div className="adaptation-overlay" onClick={() => setSelectedReport(null)}>
                <div className="adaptation-content" onClick={e => e.stopPropagation()}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                    <h2 style={{ margin: 0, fontSize: '20px' }}>{getCategoryLabel(selectedReport.category)}</h2>
                    <button onClick={() => setSelectedReport(null)} style={{ background: 'transparent', border: 'none', color: 'var(--muted)', fontSize: '20px', cursor: 'pointer' }}>✕</button>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px', fontSize: '13px' }}>
                    <div><strong>Status Atual:</strong> <span style={{ color: getStatusColor(selectedReport.status) }}>{getStatusLabel(selectedReport.status)}</span></div>
                    <div><strong>Local:</strong> {selectedReport.location_description || 'Não informado'}</div>
                    <div><strong>Relatado por:</strong> {selectedReport.is_anonymous_to_staff ? 'Anônimo para equipe' : (selectedReport.reporter?.full_name || 'Aluno')}</div>
                  </div>

                  <div style={{ background: 'var(--panel-2)', padding: '14px', borderRadius: '10px', marginBottom: '16px', fontSize: '14px', lineHeight: '1.5' }}>
                    {selectedReport.description}
                  </div>

                  <label style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '18px', fontSize: '13px' }}>
                    Observações da Equipe
                    <textarea
                      value={staffNotes}
                      onChange={e => setStaffNotes(e.target.value)}
                      placeholder="Registre providências tomadas..."
                      style={{ minHeight: '80px', padding: '12px', borderRadius: '10px', background: 'var(--field)', color: 'var(--text)', border: '1px solid var(--line)', fontFamily: 'inherit', resize: 'vertical' }}
                    />
                  </label>

                  <div style={{ fontSize: '13px', fontWeight: 'bold', marginBottom: '10px' }}>Alterar Status:</div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => updateReportStatus(selectedReport.id, 'open')}
                      style={{
                        padding: '12px 8px',
                        borderRadius: '10px',
                        border: '1px solid',
                        borderColor: selectedReport.status === 'open' ? 'var(--accent)' : 'var(--line)',
                        background: selectedReport.status === 'open' ? 'var(--accent)' : 'var(--panel-2)',
                        color: selectedReport.status === 'open' ? 'var(--accent-ink)' : 'var(--text)',
                        fontWeight: 'bold',
                        fontSize: '12px',
                        cursor: 'pointer'
                      }}
                    >
                      Aberta
                    </button>
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => updateReportStatus(selectedReport.id, 'in_review')}
                      style={{
                        padding: '12px 8px',
                        borderRadius: '10px',
                        border: '1px solid',
                        borderColor: selectedReport.status === 'in_review' ? 'var(--accent)' : 'var(--line)',
                        background: selectedReport.status === 'in_review' ? 'var(--accent)' : 'var(--panel-2)',
                        color: selectedReport.status === 'in_review' ? 'var(--accent-ink)' : 'var(--text)',
                        fontWeight: 'bold',
                        fontSize: '12px',
                        cursor: 'pointer'
                      }}
                    >
                      Em Análise
                    </button>
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => updateReportStatus(selectedReport.id, 'resolved')}
                      style={{
                        padding: '12px 8px',
                        borderRadius: '10px',
                        border: '1px solid',
                        borderColor: selectedReport.status === 'resolved' ? 'var(--accent)' : 'var(--line)',
                        background: selectedReport.status === 'resolved' ? 'var(--accent)' : 'var(--panel-2)',
                        color: selectedReport.status === 'resolved' ? 'var(--accent-ink)' : 'var(--text)',
                        fontWeight: 'bold',
                        fontSize: '12px',
                        cursor: 'pointer'
                      }}
                    >
                      Resolvida
                    </button>
                  </div>
                </div>
              </div>
            )}
          </section>
        )}

        {/* ==================== 6. GESTÃO DE CONTEÚDO (ADMIN & EMPLOYEE) ==================== */}
        {isStaff && currentTab === 'admin-manage' && (
          <section style={{ maxWidth: '720px' }}>
            <div style={{ marginBottom: '20px' }}>
              <h1 style={{ fontSize: '30px', margin: 0 }}>Gestão de <em style={{ color: 'var(--accent)' }}>Conteúdo.</em></h1>
              <p style={{ color: 'var(--muted)', margin: '5px 0 0' }}>Cadastre aulas, crie exercícios ou edite o catálogo existente e suas adaptações.</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px', background: 'var(--panel)', padding: '6px', borderRadius: '12px', border: '1px solid var(--line)', marginBottom: '24px' }}>
              <button
                type="button"
                onClick={() => { setAdminManageTab('classes'); clearFeedback(); }}
                style={{
                  padding: '10px 6px',
                  borderRadius: '8px',
                  border: 'none',
                  background: adminManageTab === 'classes' ? 'var(--accent)' : 'transparent',
                  color: adminManageTab === 'classes' ? 'var(--accent-ink)' : 'var(--text)',
                  fontWeight: 'bold',
                  fontSize: '12px',
                  cursor: 'pointer'
                }}
              >
                Nova Aula
              </button>
              <button
                type="button"
                onClick={() => { setAdminManageTab('catalog-new'); clearFeedback(); }}
                style={{
                  padding: '10px 6px',
                  borderRadius: '8px',
                  border: 'none',
                  background: adminManageTab === 'catalog-new' ? 'var(--accent)' : 'transparent',
                  color: adminManageTab === 'catalog-new' ? 'var(--accent-ink)' : 'var(--text)',
                  fontWeight: 'bold',
                  fontSize: '12px',
                  cursor: 'pointer'
                }}
              >
                Novo Exercício
              </button>
              <button
                type="button"
                onClick={() => { setAdminManageTab('catalog-edit'); clearFeedback(); loadCatalogItems(); }}
                style={{
                  padding: '10px 6px',
                  borderRadius: '8px',
                  border: 'none',
                  background: adminManageTab === 'catalog-edit' ? 'var(--accent)' : 'transparent',
                  color: adminManageTab === 'catalog-edit' ? 'var(--accent-ink)' : 'var(--text)',
                  fontWeight: 'bold',
                  fontSize: '12px',
                  cursor: 'pointer'
                }}
              >
                Editar Catálogo
              </button>
            </div>

            {adminManageTab === 'classes' && (
              <form onSubmit={createGymClass} className="auth-form">
                <label>
                  Nome da Aula
                  <input value={className} onChange={e => setClassName(e.target.value)} placeholder="Ex: Musculação Assistida" required />
                </label>

                <label>
                  Professor(a) / Instrutor(a)
                  <input value={classInstructor} onChange={e => setClassInstructor(e.target.value)} placeholder="Ex: Carlos Mendes" required />
                </label>

                <div style={{ display: 'flex', gap: '10px' }}>
                  <label style={{ flex: 2 }}>
                    Dias e Horário
                    <input value={classSchedule} onChange={e => setClassSchedule(e.target.value)} placeholder="Ex: Ter - Qui | 14:00" required />
                  </label>
                  <label style={{ flex: 1 }}>
                    Vagas
                    <input type="number" min="1" value={classSpots} onChange={e => setClassSpots(e.target.value)} required />
                  </label>
                </div>

                <label>
                  URL da Imagem de Capa (Opcional)
                  <input type="url" value={classImage} onChange={e => setClassImage(e.target.value)} placeholder="https://..." />
                </label>

                <label>
                  Descrição da Aula
                  <textarea
                    value={classDesc}
                    onChange={e => setClassDesc(e.target.value)}
                    placeholder="Descreva os detalhes e adaptações da turma..."
                    required
                    style={{ minHeight: '90px', padding: '12px', borderRadius: '10px', background: 'var(--field)', color: 'var(--text)', border: '1px solid var(--line)', fontFamily: 'inherit', resize: 'vertical' }}
                  />
                </label>

                <div className="toggle-row" style={{ background: 'var(--panel)', padding: '12px 14px', borderRadius: '10px', border: '1px solid var(--line)' }}>
                  <span>Aula Inclusiva / Acessível</span>
                  <label className="switch">
                    <input type="checkbox" checked={classAccessible} onChange={e => setClassAccessible(e.target.checked)} />
                    <span className="slider"></span>
                  </label>
                </div>

                {error && <div className="feedback feedback-error">{error}</div>}
                {message && <div className="feedback feedback-success">{message}</div>}

                <button className="submit-button" type="submit" disabled={busy}>
                  Cadastrar Aula
                </button>
              </form>
            )}

            {adminManageTab === 'catalog-new' && (
              <form onSubmit={createCatalogExercise} className="auth-form">
                <label>
                  Nome do Exercício
                  <input value={catExName} onChange={e => setCatExName(e.target.value)} placeholder="Ex: Supino Reto com Halteres" required />
                </label>

                <label>
                  Grupo Muscular
                  <select
                    value={catExMuscle}
                    onChange={e => setCatExMuscle(e.target.value)}
                    style={{ height: '50px', borderRadius: '10px', padding: '0 14px', background: 'var(--field)', color: 'var(--text)', border: '1px solid var(--line)', outline: 'none', fontSize: '14px' }}
                  >
                    <option value="Peito">Peito</option>
                    <option value="Costas">Costas</option>
                    <option value="Pernas">Pernas</option>
                    <option value="Ombros">Ombros</option>
                    <option value="Bíceps">Bíceps</option>
                    <option value="Tríceps">Tríceps</option>
                    <option value="Abdômen">Abdômen</option>
                  </select>
                </label>

                <label>
                  URL do GIF / Demonstração
                  <input type="url" value={catExMedia} onChange={e => setCatExMedia(e.target.value)} placeholder="https://...gif" required />
                </label>

                <label>
                  Descrição Geral
                  <input value={catExDesc} onChange={e => setCatExDesc(e.target.value)} placeholder="Ex: Fortalecimento do peitoral." />
                </label>

                <div style={{ borderTop: '1px solid var(--line)', paddingTop: '15px', marginTop: '5px' }}>
                  <h4 style={{ margin: '0 0 12px', color: 'var(--accent)' }}>Adaptação para Acessibilidade (Opcional)</h4>

                  <label style={{ marginBottom: '10px', display: 'block' }}>
                    Tipo de Necessidade
                    <select
                      value={catAdaptType}
                      onChange={e => setCatAdaptType(e.target.value)}
                      style={{ width: '100%', marginTop: '6px', height: '50px', borderRadius: '10px', padding: '0 14px', background: 'var(--field)', color: 'var(--text)', border: '1px solid var(--line)', outline: 'none', fontSize: '14px' }}
                    >
                      <option value="mobility">Mobilidade Reduzida</option>
                      <option value="visual">Deficiência Visual</option>
                      <option value="hearing">Deficiência Auditiva</option>
                      <option value="intellectual">Deficiência Intelectual</option>
                    </select>
                  </label>

                  <label style={{ marginBottom: '10px', display: 'block' }}>
                    Instruções de Adaptação
                    <textarea
                      value={catAdaptInstructions}
                      onChange={e => setCatAdaptInstructions(e.target.value)}
                      placeholder="Ex: Utilizar máquinas com apoio para as costas e ajustar a altura..."
                      style={{ width: '100%', marginTop: '6px', minHeight: '90px', padding: '12px', borderRadius: '10px', background: 'var(--field)', color: 'var(--text)', border: '1px solid var(--line)', fontFamily: 'inherit', resize: 'vertical' }}
                    />
                  </label>

                  <label style={{ display: 'block' }}>
                    Exercício Alternativo (Opcional)
                    <input value={catAdaptAlt} onChange={e => setCatAdaptAlt(e.target.value)} placeholder="Ex: Supino na Máquina" style={{ marginTop: '6px' }} />
                  </label>
                </div>

                {error && <div className="feedback feedback-error">{error}</div>}
                {message && <div className="feedback feedback-success">{message}</div>}

                <button className="submit-button" type="submit" disabled={busy}>
                  Salvar no Catálogo
                </button>
              </form>
            )}

            {adminManageTab === 'catalog-edit' && (
              <div>
                <input
                  type="text"
                  value={adminCatalogSearch}
                  onChange={e => setAdminCatalogSearch(e.target.value)}
                  placeholder="Buscar exercício pelo nome..."
                  style={{ width: '100%', height: '46px', borderRadius: '10px', padding: '0 14px', background: 'var(--field)', color: 'var(--text)', border: '1px solid var(--line)', marginBottom: '12px' }}
                />

                <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '12px', marginBottom: '16px' }}>
                  {['Todos', 'Peito', 'Costas', 'Pernas', 'Ombros', 'Bíceps', 'Tríceps', 'Abdômen'].map(group => (
                    <button
                      key={group}
                      type="button"
                      onClick={() => setAdminCatalogFilter(group)}
                      style={{
                        padding: '6px 14px',
                        borderRadius: '20px',
                        border: '1px solid',
                        background: adminCatalogFilter === group ? 'var(--accent)' : 'transparent',
                        color: adminCatalogFilter === group ? 'var(--accent-ink)' : 'var(--text)',
                        borderColor: adminCatalogFilter === group ? 'var(--accent)' : 'var(--line)',
                        fontSize: '12px',
                        fontWeight: 'bold',
                        cursor: 'pointer',
                        whiteSpace: 'nowrap'
                      }}
                    >
                      {group}
                    </button>
                  ))}
                </div>

                {catalogList
                  .filter(ex => (adminCatalogFilter === 'Todos' || ex.muscle_group === adminCatalogFilter))
                  .filter(ex => ex.name.toLowerCase().includes(adminCatalogSearch.toLowerCase()))
                  .map(ex => (
                    <div
                      key={ex.id}
                      onClick={() => openEditCatalogItem(ex)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '14px',
                        background: 'var(--panel)',
                        border: '1px solid var(--line)',
                        borderRadius: '12px',
                        padding: '12px',
                        marginBottom: '10px',
                        cursor: 'pointer'
                      }}
                    >
                      <div style={{ width: '54px', height: '54px', borderRadius: '8px', overflow: 'hidden', background: 'var(--panel-2)', flexShrink: 0, display: 'grid', placeItems: 'center' }}>
                        {ex.media_url ? (
                          <img src={ex.media_url} alt={ex.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        ) : (
                          <IconDumbbell />
                        )}
                      </div>
                      <div style={{ flex: 1 }}>
                        <h4 style={{ margin: 0, fontSize: '15px' }}>{ex.name}</h4>
                        <span style={{ fontSize: '12px', color: 'var(--accent)' }}>{ex.muscle_group}</span>
                        {ex.description && <p style={{ margin: '3px 0 0', fontSize: '12px', color: 'var(--muted)' }}>{ex.description}</p>}
                      </div>
                      <span style={{ fontSize: '12px', color: 'var(--accent)', fontWeight: 'bold' }}>Editar →</span>
                    </div>
                  ))}
              </div>
            )}

            {editingCatalogItem && (
              <div className="adaptation-overlay" onClick={() => setEditingCatalogItem(null)}>
                <div className="adaptation-content" onClick={e => e.stopPropagation()} style={{ maxHeight: '88vh', overflowY: 'auto' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                    <h2 style={{ margin: 0, fontSize: '20px' }}>Editar Exercício</h2>
                    <button onClick={() => setEditingCatalogItem(null)} style={{ background: 'transparent', border: 'none', color: 'var(--muted)', fontSize: '20px', cursor: 'pointer' }}>✕</button>
                  </div>

                  {editExMedia && (
                    <div style={{ height: '160px', borderRadius: '10px', overflow: 'hidden', background: 'var(--panel-2)', marginBottom: '16px' }}>
                      <img src={editExMedia} alt={editExName} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                  )}

                  <form onSubmit={saveCatalogExerciseEdit} className="auth-form">
                    <label>
                      Nome do Exercício
                      <input value={editExName} onChange={e => setEditExName(e.target.value)} required />
                    </label>

                    <label>
                      Grupo Muscular
                      <select
                        value={editExMuscle}
                        onChange={e => setEditExMuscle(e.target.value)}
                        style={{ height: '48px', borderRadius: '10px', padding: '0 14px', background: 'var(--field)', color: 'var(--text)', border: '1px solid var(--line)', outline: 'none', fontSize: '14px' }}
                      >
                        <option value="Peito">Peito</option>
                        <option value="Costas">Costas</option>
                        <option value="Pernas">Pernas</option>
                        <option value="Ombros">Ombros</option>
                        <option value="Bíceps">Bíceps</option>
                        <option value="Tríceps">Tríceps</option>
                        <option value="Abdômen">Abdômen</option>
                      </select>
                    </label>

                    <label>
                      URL do GIF / Mídia
                      <input type="url" value={editExMedia} onChange={e => setEditExMedia(e.target.value)} />
                    </label>

                    <label>
                      Descrição
                      <textarea
                        value={editExDesc}
                        onChange={e => setEditExDesc(e.target.value)}
                        style={{ minHeight: '70px', padding: '12px', borderRadius: '10px', background: 'var(--field)', color: 'var(--text)', border: '1px solid var(--line)', fontFamily: 'inherit', resize: 'vertical' }}
                      />
                    </label>

                    <div style={{ display: 'flex', gap: '10px' }}>
                      <button type="submit" disabled={busy} className="submit-button" style={{ flex: 2 }}>
                        Salvar Alterações
                      </button>
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => deleteCatalogExercise(editingCatalogItem.id)}
                        className="submit-button"
                        style={{ flex: 1, background: 'transparent', border: '1px solid var(--danger)', color: 'var(--danger)' }}
                      >
                        Excluir
                      </button>
                    </div>
                  </form>

                  <div style={{ borderTop: '1px solid var(--line)', marginTop: '24px', paddingTop: '20px' }}>
                    <h3 style={{ margin: '0 0 12px', fontSize: '16px', color: 'var(--accent)' }}>
                      Adaptações Vinculadas ({editingAdaptations.length})
                    </h3>

                    {editingAdaptations.map((ad, index) => (
                      <div key={ad.id} style={{ background: 'var(--panel-2)', padding: '14px', borderRadius: '10px', marginBottom: '12px', border: '1px solid var(--line)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                          <select
                            value={ad.disability_type}
                            onChange={e => {
                              const updated = [...editingAdaptations];
                              updated[index] = { ...ad, disability_type: e.target.value };
                              setEditingAdaptations(updated);
                            }}
                            style={{ height: '38px', borderRadius: '8px', padding: '0 10px', background: 'var(--field)', color: 'var(--text)', border: '1px solid var(--line)', fontSize: '13px' }}
                          >
                            <option value="mobility">Mobilidade Reduzida</option>
                            <option value="visual">Deficiência Visual</option>
                            <option value="hearing">Deficiência Auditiva</option>
                            <option value="intellectual">Deficiência Intelectual</option>
                          </select>

                          <button
                            type="button"
                            onClick={() => deleteExistingAdaptation(ad.id)}
                            style={{ background: 'transparent', border: 'none', color: 'var(--danger)', fontSize: '12px', cursor: 'pointer' }}
                          >
                            Remover
                          </button>
                        </div>

                        <textarea
                          value={ad.instructions}
                          onChange={e => {
                            const updated = [...editingAdaptations];
                            updated[index] = { ...ad, instructions: e.target.value };
                            setEditingAdaptations(updated);
                          }}
                          style={{ width: '100%', minHeight: '75px', padding: '10px', borderRadius: '8px', background: 'var(--field)', color: 'var(--text)', border: '1px solid var(--line)', fontFamily: 'inherit', fontSize: '13px', marginBottom: '8px' }}
                        />

                        <input
                          value={ad.alternative_exercise || ''}
                          placeholder="Exercício alternativo (opcional)"
                          onChange={e => {
                            const updated = [...editingAdaptations];
                            updated[index] = { ...ad, alternative_exercise: e.target.value };
                            setEditingAdaptations(updated);
                          }}
                          style={{ width: '100%', height: '38px', borderRadius: '8px', padding: '0 10px', background: 'var(--field)', color: 'var(--text)', border: '1px solid var(--line)', fontSize: '13px', marginBottom: '8px' }}
                        />

                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => updateExistingAdaptation(ad)}
                          style={{ width: '100%', padding: '8px', borderRadius: '8px', background: 'var(--accent)', color: 'var(--accent-ink)', border: 'none', fontWeight: 'bold', fontSize: '12px', cursor: 'pointer' }}
                        >
                          Salvar Esta Adaptação
                        </button>
                      </div>
                    ))}

                    <div style={{ background: 'var(--panel)', padding: '14px', borderRadius: '10px', border: '1px dashed var(--line)', marginTop: '14px' }}>
                      <h4 style={{ margin: '0 0 10px', fontSize: '14px' }}>+ Adicionar Nova Adaptação</h4>
                      <select
                        value={newEditAdaptType}
                        onChange={e => setNewEditAdaptType(e.target.value)}
                        style={{ width: '100%', height: '42px', borderRadius: '8px', padding: '0 10px', background: 'var(--field)', color: 'var(--text)', border: '1px solid var(--line)', fontSize: '13px', marginBottom: '8px' }}
                      >
                        <option value="mobility">Mobilidade Reduzida</option>
                        <option value="visual">Deficiência Visual</option>
                        <option value="hearing">Deficiência Auditiva</option>
                        <option value="intellectual">Deficiência Intelectual</option>
                      </select>

                      <textarea
                        value={newEditAdaptInstructions}
                        onChange={e => setNewEditAdaptInstructions(e.target.value)}
                        placeholder="Instruções de adaptação para este exercício..."
                        style={{ width: '100%', minHeight: '70px', padding: '10px', borderRadius: '8px', background: 'var(--field)', color: 'var(--text)', border: '1px solid var(--line)', fontFamily: 'inherit', fontSize: '13px', marginBottom: '8px' }}
                      />

                      <input
                        value={newEditAdaptAlt}
                        onChange={e => setNewEditAdaptAlt(e.target.value)}
                        placeholder="Exercício alternativo (opcional)"
                        style={{ width: '100%', height: '40px', borderRadius: '8px', padding: '0 10px', background: 'var(--field)', color: 'var(--text)', border: '1px solid var(--line)', fontSize: '13px', marginBottom: '10px' }}
                      />

                      <button
                        type="button"
                        disabled={busy || !newEditAdaptInstructions.trim()}
                        onClick={addAdaptationToEditedExercise}
                        className="submit-button"
                        style={{ height: '42px', fontSize: '13px', margin: 0 }}
                      >
                        Adicionar Adaptação
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </section>
        )}

        {/* ==================== VISÃO DO ALUNO ==================== */}

        {/* ABA: HOME */}
        {!isStaff && currentTab === 'home' && !isWorkoutActive && (
          <div className="dashboard-grid">
            <section>
              <div className="dashboard-greeting">
                <div className="welcome-kicker"><i /> CONTA CONECTADA</div>
                <h1>Bem-vindo(a),<br /><em>{firstName}.</em></h1>
                <p className="welcome-lead">Seu espaço para treinar com segurança e acessibilidade.</p>
              </div>
              
              <div className="status-card">
                <span className="status-icon"><IconShield /></span>
                <div><h3>Academia Segura</h3><p>Tudo funcionando bem!</p></div>
              </div>

              <div className="stat-grid">
                <div className="stat-circle-container">
                  <div className="stat-circle">{totalWorkouts}</div>
                  <span className="stat-label-circle">Treinos feitos</span>
                </div>
                <div className="stat-circle-container">
                  <div className="stat-circle">{totalHits}</div>
                  <span className="stat-label-circle">Hits feitos</span>
                </div>
              </div>

              <h3 style={{ margin: '30px 0 15px' }}>Treinos Disponíveis</h3>
              {workouts.length > 0 ? workouts.slice(0, 3).map(w => (
                <div key={w.id} className="workout-card" onClick={() => openWorkout(w)}>
                  <div style={{ width: '48px', height: '48px', borderRadius: '10px', overflow: 'hidden', flexShrink: 0, background: 'var(--panel-2)', display: 'grid', placeItems: 'center', color: 'var(--accent)' }}>
                    {w.cover_url ? (
                      <img src={w.cover_url} alt={w.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    ) : (
                      <IconDumbbell />
                    )}
                  </div>
                  <div style={{ flex: 1 }}>
                    <h4 style={{ margin: 0, fontSize: '15px' }}>{w.name}</h4>
                    <p style={{ margin: '4px 0 0', fontSize: '12px', color: 'var(--muted)' }}>{w.description}</p>
                    {w.created_by && w.created_by !== user.id && w.creator?.full_name && (
                      <span style={{ display: 'inline-block', marginTop: '4px', fontSize: '11px', color: 'var(--accent)', fontWeight: 'bold' }}>
                        Prescrito por Prof. {w.creator.full_name}
                      </span>
                    )}
                  </div>
                  <span style={{ color: 'var(--muted)' }}>→</span>
                </div>
              )) : <p style={{ color: 'var(--muted)' }}>Nenhum treino disponível.</p>}
            </section>

            <aside>
              <div style={{ marginBottom: '15px' }}>
                <h3 style={{ margin: 0, fontSize: '18px' }}>Academias Próximas</h3>
                <p style={{ margin: '4px 0 0', fontSize: '12px', color: 'var(--muted)' }}>Encontre a academia mais próxima de você!</p>
              </div>

              <div className="map-wrapper" style={{ padding: 0, overflow: 'hidden', height: '260px' }}>
                <iframe
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                  src="https://maps.google.com/maps?q=academias%20proximas&t=&z=13&ie=UTF8&iwloc=&output=embed"
                ></iframe>
              </div>

              <button onClick={() => setCurrentTab('new-occurrence')} className="submit-button" style={{ width: '100%', background: 'transparent', border: '1px solid var(--accent)', color: 'var(--accent)' }}>
                RELATAR OCORRÊNCIA
              </button>
            </aside>
          </div>
        )}

        {/* ABA: AGENDA DE AULAS (ALUNO, ADMIN E EMPLOYEE) */}
        {currentTab === 'schedule' && !isWorkoutActive && (
          <section>
            <div style={{ marginBottom: '30px' }}>
              <h1 style={{ fontSize: '32px', margin: 0 }}>Nossa <em style={{color:'var(--accent)'}}>Agenda.</em></h1>
              <p style={{ color: 'var(--muted)', margin: '5px 0 0' }}>
                {isStaff
                  ? 'Clique em uma turma para ver os alunos inscritos ou editar (suas turmas).'
                  : 'Clique em uma turma para ver os detalhes e se inscrever.'}
              </p>
            </div>

            <div style={{ display: 'flex', gap: '20px', flexDirection: 'column' }}>
              {classes.map(c => {
                const isBooked = myBookings.some(b => b.class_id === c.id);
                const isOwner = isAdmin || (isEmployee && c.created_by === user?.id);
                
                return (
                  <div key={c.id} onClick={() => handleSelectClass(c)} style={{ background: 'var(--panel)', border: isBooked && !isStaff ? '1px solid var(--accent)' : '1px solid var(--line)', borderRadius: '12px', overflow: 'hidden', cursor: 'pointer', transition: '0.2s' }}>
                    <div style={{ display: 'flex', padding: '20px', gap: '15px', alignItems: 'center' }}>
                      
                      <div style={{ width: '48px', height: '48px', flexShrink: 0, display: 'grid', placeItems: 'center', background: 'transparent' }}>
                        {c.image_url ? (
                          <img src={c.image_url} alt={c.name} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '8px' }} />
                        ) : (
                          <IconCalendarGreen />
                        )}
                      </div>

                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
                          <div>
                            <h3 style={{ margin: 0, fontSize: '18px', color: isBooked && !isStaff ? 'var(--accent)' : 'var(--text)' }}>{c.name}</h3>
                            <p style={{ margin: '4px 0 0', fontSize: '13px', color: 'var(--muted)' }}>Prof. {c.instructor}</p>
                          </div>
                          {c.is_accessible && (
                            <span style={{ background: 'var(--panel-2)', color: 'var(--accent)', fontSize: '10px', fontWeight: 'bold', padding: '4px 8px', borderRadius: '4px' }}>♿ INCLUSIVO</span>
                          )}
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '13px', color: 'var(--text)' }}>
                          <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'transparent' }}>
                              <IconCalendarGreen />
                              <span>{c.schedule}</span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                              <IconUser /> {c.spots_available} vagas
                            </div>
                          </div>
                          {isStaff ? (
                            <span style={{ fontSize: '11px', color: isOwner ? 'var(--accent)' : 'var(--muted)', fontWeight: 'bold' }}>
                              {isOwner ? 'Editar / Inscritos →' : 'Ver Inscritos →'}
                            </span>
                          ) : (
                            isBooked && <span style={{ fontSize: '11px', color: 'var(--accent)', fontWeight: 'bold' }}>Inscrito ✓</span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* MODAL DE DETALHES DA AULA (ALUNO, ADMIN E EMPLOYEE) */}
        {selectedClass && (
          <div className="adaptation-overlay" onClick={() => setSelectedClass(null)}>
            <div className="adaptation-content" onClick={e => e.stopPropagation()} style={{ maxHeight: '88vh', overflowY: 'auto' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h2 style={{ margin: 0, fontSize: '24px' }}>{isEditingClass ? 'Editar Aula' : selectedClass.name}</h2>
                <button onClick={() => setSelectedClass(null)} style={{ background: 'transparent', border: 'none', color: 'var(--muted)', fontSize: '20px', cursor: 'pointer' }}>✕</button>
              </div>

              {canManageSelectedClass && isEditingClass ? (
                <form onSubmit={saveGymClassEdit} className="auth-form">
                  <label>
                    Nome da Aula
                    <input value={editClassName} onChange={e => setEditClassName(e.target.value)} required />
                  </label>

                  <label>
                    Professor(a)
                    <input value={editClassInstructor} onChange={e => setEditClassInstructor(e.target.value)} required />
                  </label>

                  <div style={{ display: 'flex', gap: '10px' }}>
                    <label style={{ flex: 2 }}>
                      Dias e Horário
                      <input value={editClassSchedule} onChange={e => setEditClassSchedule(e.target.value)} required />
                    </label>
                    <label style={{ flex: 1 }}>
                      Vagas
                      <input type="number" min="0" value={editClassSpots} onChange={e => setEditClassSpots(e.target.value)} required />
                    </label>
                  </div>

                  <label>
                    URL da Imagem de Capa
                    <input type="url" value={editClassImage} onChange={e => setEditClassImage(e.target.value)} placeholder="https://..." />
                  </label>

                  <label>
                    Descrição
                    <textarea
                      value={editClassDesc}
                      onChange={e => setEditClassDesc(e.target.value)}
                      required
                      style={{ minHeight: '90px', padding: '12px', borderRadius: '10px', background: 'var(--field)', color: 'var(--text)', border: '1px solid var(--line)', fontFamily: 'inherit', resize: 'vertical' }}
                    />
                  </label>

                  <div className="toggle-row" style={{ background: 'var(--panel)', padding: '12px 14px', borderRadius: '10px', border: '1px solid var(--line)' }}>
                    <span>Aula Inclusiva / Acessível</span>
                    <label className="switch">
                      <input type="checkbox" checked={editClassAccessible} onChange={e => setEditClassAccessible(e.target.checked)} />
                      <span className="slider"></span>
                    </label>
                  </div>

                  <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                    <button type="submit" disabled={busy} className="submit-button" style={{ flex: 1 }}>Salvar</button>
                    <button type="button" onClick={() => setIsEditingClass(false)} className="submit-button" style={{ flex: 1, background: 'transparent', border: '1px solid var(--line)', color: 'var(--text)' }}>Cancelar</button>
                  </div>
                </form>
              ) : (
                <>
                  <div style={{ display: 'flex', gap: '15px', marginBottom: '20px', flexWrap: 'wrap' }}>
                    <span style={{ background: 'var(--panel-2)', padding: '6px 12px', borderRadius: '8px', fontSize: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}><IconUser /> Prof. {selectedClass.instructor}</span>
                    <span style={{ background: 'var(--panel-2)', padding: '6px 12px', borderRadius: '8px', fontSize: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}><IconCalendarGreen /> {selectedClass.schedule}</span>
                    <span style={{ background: 'var(--panel-2)', padding: '6px 12px', borderRadius: '8px', fontSize: '12px', display: 'flex', alignItems: 'center', gap: '6px', color: selectedClass.spots_available > 0 ? 'var(--success)' : 'var(--danger)' }}>{selectedClass.spots_available} vagas disponíveis</span>
                  </div>

                  <div style={{ marginBottom: '24px' }}>
                    <h4 style={{ margin: '0 0 8px' }}>Sobre a aula</h4>
                    <p style={{ fontSize: '14px', lineHeight: '1.6', color: 'var(--muted)', margin: 0 }}>
                      {selectedClass.description || "Nenhuma descrição detalhada disponível para esta turma."}
                    </p>
                  </div>

                  {selectedClass.is_accessible && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', background: 'color-mix(in srgb, var(--accent) 10%, transparent)', padding: '15px', borderRadius: '10px', marginBottom: '20px', border: '1px solid color-mix(in srgb, var(--accent) 30%, transparent)' }}>
                      <span style={{ fontSize: '24px' }}>♿</span>
                      <div>
                        <h4 style={{ margin: 0, color: 'var(--accent)', fontSize: '14px' }}>Aula Inclusiva</h4>
                        <p style={{ margin: 0, fontSize: '12px', color: 'var(--text)' }}>Esta turma possui adaptações e suporte para pessoas com deficiência.</p>
                      </div>
                    </div>
                  )}

                  {isStaff ? (
                    <div>
                      {canManageSelectedClass ? (
                        <div style={{ display: 'flex', gap: '10px', marginBottom: '24px' }}>
                          <button
                            type="button"
                            onClick={() => setIsEditingClass(true)}
                            className="submit-button"
                            style={{ flex: 2, height: '46px', fontSize: '14px', margin: 0 }}
                          >
                            Editar Aula
                          </button>
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() => deleteGymClass(selectedClass.id)}
                            className="submit-button"
                            style={{ flex: 1, height: '46px', fontSize: '14px', margin: 0, background: 'transparent', border: '1px solid var(--danger)', color: 'var(--danger)' }}
                          >
                            Excluir
                          </button>
                        </div>
                      ) : (
                        <div style={{ background: 'var(--panel-2)', padding: '10px 14px', borderRadius: '8px', fontSize: '12px', color: 'var(--muted)', marginBottom: '20px', border: '1px solid var(--line)' }}>
                          Aula criada por outro instrutor. Apenas o criador ou o administrador pode alterar os dados desta turma.
                        </div>
                      )}

                      <div style={{ borderTop: '1px solid var(--line)', paddingTop: '18px' }}>
                        <h4 style={{ margin: '0 0 12px', color: 'var(--accent)' }}>
                          Alunos Inscritos ({classAttendees.length})
                        </h4>

                        {loadingAttendees ? (
                          <p style={{ fontSize: '13px', color: 'var(--muted)' }}>Carregando inscritos...</p>
                        ) : classAttendees.length > 0 ? (
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            {classAttendees.map(att => (
                              <div key={att.booking_key} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--panel-2)', padding: '10px 14px', borderRadius: '10px', border: '1px solid var(--line)' }}>
                                <div>
                                  <strong style={{ fontSize: '14px', display: 'block' }}>
                                    {att.student?.full_name || 'Aluno sem nome'}
                                  </strong>
                                  {att.student?.phone && (
                                    <span style={{ fontSize: '12px', color: 'var(--muted)' }}>{att.student.phone}</span>
                                  )}
                                </div>
                                {canManageSelectedClass && (
                                  <button
                                    type="button"
                                    disabled={busy}
                                    onClick={() => removeStudentFromClass(att.user_id)}
                                    style={{ background: 'transparent', border: '1px solid var(--danger)', color: 'var(--danger)', borderRadius: '6px', padding: '5px 10px', fontSize: '11px', cursor: 'pointer' }}
                                  >
                                    Remover
                                  </button>
                                )}
                              </div>
                            ))}
                          </div>
                        ) : (
                          <p style={{ fontSize: '13px', color: 'var(--muted)' }}>Nenhum aluno inscrito nesta turma ainda.</p>
                        )}
                      </div>
                    </div>
                  ) : (() => {
                    const booking = myBookings.find(b => b.class_id === selectedClass.id);
                    const isBooked = !!booking;
                    const isFull = selectedClass.spots_available <= 0 && !isBooked;

                    return isBooked ? (
                      <button 
                        onClick={() => cancelBooking(selectedClass.id)}
                        className="submit-button" 
                        style={{ width: '100%', background: 'transparent', border: '1px solid var(--danger)', color: 'var(--danger)', height: '50px', fontSize: '15px' }}
                      >
                        Cancelar Inscrição
                      </button>
                    ) : (
                      <button 
                        onClick={() => bookClass(selectedClass.id)}
                        disabled={isFull || busy}
                        className="submit-button" 
                        style={{ width: '100%', height: '50px', fontSize: '15px', opacity: isFull ? 0.5 : 1 }}
                      >
                        {isFull ? 'Turma Lotada' : 'Confirmar Inscrição'}
                      </button>
                    );
                  })()}
                </>
              )}
            </div>
          </div>
        )}

        {/* ABA: LISTA DE TREINOS (ALUNO) */}
        {currentTab === 'workouts' && !isWorkoutActive && (
          <section>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h1 style={{ fontSize: '32px', margin: 0 }}>Meus <em style={{color:'var(--accent)'}}>Treinos.</em></h1>
              {!isCreatingWorkout && (
                <button onClick={() => { setIsCreatingWorkout(true); setEditingWorkoutId(null); setNewWorkoutName(''); setNewWorkoutDesc(''); setNewWorkoutCover(''); }} className="submit-button" style={{ width: 'auto', padding: '0 20px', margin: 0 }}>
                  + Novo
                </button>
              )}
            </div>

            {isCreatingWorkout && (
              <form onSubmit={saveWorkout} className="auth-form" style={{ background: 'var(--panel-2)', padding: '20px', borderRadius: '12px', marginBottom: '30px', border: '1px solid var(--line)' }}>
                <h3 style={{ margin: 0 }}>{editingWorkoutId ? 'Editar Treino' : 'Criar Novo Treino'}</h3>
                <label>Nome do Treino<input value={newWorkoutName} onChange={e => setNewWorkoutName(e.target.value)} placeholder="Ex: Treino de Sábado" required /></label>
                <label>Descrição<input value={newWorkoutDesc} onChange={e => setNewWorkoutDesc(e.target.value)} placeholder="Ex: Foco em Cardio • 30 min" required /></label>
                <label>Link da Foto de Capa (Opcional)<input value={newWorkoutCover} onChange={e => setNewWorkoutCover(e.target.value)} placeholder="https://..." /></label>
                <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                  <button className="submit-button" type="submit" disabled={busy} style={{ flex: 1 }}>{editingWorkoutId ? 'Salvar' : 'Criar'}</button>
                  <button type="button" onClick={() => setIsCreatingWorkout(false)} className="submit-button" style={{ flex: 1, background: 'transparent', border: '1px solid var(--line)', color: 'var(--text)' }}>Cancelar</button>
                </div>
              </form>
            )}

            {workouts.length > 0 ? workouts.map(w => {
              const isPrescribedByTeacher = Boolean(w.created_by && w.created_by !== user.id);
              const isOwnWorkout = w.user_id === user.id && !isPrescribedByTeacher;

              return (
                <div key={w.id} className="workout-card" style={{ flexDirection: 'column', alignItems: 'stretch', padding: 0, overflow: 'hidden' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', background: 'var(--panel-2)', borderBottom: '1px solid var(--line)' }}>
                    {w.user_id === null ? (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                         <div className="brand-symbol" style={{ width: 24, height: 24, padding: 3, transform: 'none', borderColor: 'var(--accent)' }}><span/><span/><span/></div>
                         <span style={{ fontSize: '11px', fontWeight: 'bold', color: 'var(--accent)' }}>INCLUA Oficial</span>
                      </div>
                    ) : isPrescribedByTeacher ? (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                         <div className="brand-symbol" style={{ width: 24, height: 24, padding: 3, transform: 'none', borderColor: 'var(--accent)' }}><span/><span/><span/></div>
                         <span style={{ fontSize: '11px', fontWeight: 'bold', color: 'var(--accent)' }}>
                           Prescrito por Prof. {w.creator?.full_name || 'Instrutor'}
                         </span>
                      </div>
                    ) : (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        {userAvatar ? <img src={userAvatar} alt="" style={{ width: '24px', height: '24px', borderRadius: '50%', objectFit: 'cover' }} /> : <div className="profile-initial" style={{ width: '24px', height: '24px', fontSize: '10px' }}>{firstName[0]}</div>}
                        <span style={{ fontSize: '11px', fontWeight: 'bold' }}>{firstName}</span>
                      </div>
                    )}

                    {isOwnWorkout && (
                      <div style={{ display: 'flex', gap: '12px' }}>
                        <button onClick={(e) => { e.stopPropagation(); setNewWorkoutName(w.name); setNewWorkoutDesc(w.description); setNewWorkoutCover(w.cover_url || ''); setEditingWorkoutId(w.id); setIsCreatingWorkout(true); }} style={{ background: 'transparent', border: 'none', color: 'var(--muted)', fontSize: '11px', cursor: 'pointer' }}>Editar</button>
                        <button onClick={(e) => { e.stopPropagation(); deleteWorkout(w.id); }} style={{ background: 'transparent', border: 'none', color: 'var(--danger)', fontSize: '11px', cursor: 'pointer' }}>Excluir</button>
                      </div>
                    )}
                  </div>

                  <div onClick={() => openWorkout(w)} style={{ padding: '16px', display: 'flex', alignItems: 'center', gap: '16px', cursor: 'pointer' }}>
                    <div style={{ width: '48px', height: '48px', borderRadius: '10px', overflow: 'hidden', flexShrink: 0, background: 'var(--panel-2)', display: 'grid', placeItems: 'center', color: 'var(--accent)' }}>
                      {w.cover_url ? (
                        <img src={w.cover_url} alt={w.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      ) : (
                        <IconDumbbell />
                      )}
                    </div>
                    <div style={{ flex: 1 }}>
                      <h4 style={{ margin: 0, fontSize: '15px' }}>{w.name}</h4>
                      <p style={{ margin: '4px 0 0', fontSize: '12px', color: 'var(--muted)' }}>{w.description}</p>
                    </div>
                    <span style={{ color: 'var(--muted)' }}>→</span>
                  </div>
                </div>
              );
            }) : (
              <div style={{ textAlign: 'center', padding: '40px 20px', color: 'var(--muted)' }}><IconDumbbell /><p>Nenhum treino disponível.</p></div>
            )}
          </section>
        )}

        {/* ABA: NOVA OCORRÊNCIA */}
        {currentTab === 'new-occurrence' && !isWorkoutActive && (
          <section style={{ maxWidth: '600px' }}>
             <button onClick={() => setCurrentTab('home')} style={{ background: 'transparent', border: 'none', color: 'var(--accent)', marginBottom: '20px', fontSize: '14px', padding: 0 }}>← Voltar</button>
             <h1>Nova <em style={{color: 'var(--accent)'}}>Ocorrência.</em></h1>
             <p style={{ color: 'var(--muted)', marginBottom: '30px' }}>Sua contribuição ajuda a manter o ambiente seguro para todos.</p>
             
             <form onSubmit={submitOccurrence} className="auth-form">
               <label style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                 Categoria do Problema
                 <select 
                   value={occurrenceCategory} 
                   onChange={e => setOccurrenceCategory(e.target.value)} 
                   style={{ height: '50px', borderRadius: '10px', padding: '0 14px', background: 'var(--field)', color: 'var(--text)', border: '1px solid var(--line)', outline: 'none', fontSize: '14px' }}
                 >
                   <option value="equipment">Equipamento Danificado</option>
                   <option value="injury">Acidente / Lesão</option>
                   <option value="accessibility">Barreira de Acessibilidade</option>
                   <option value="harassment">Assédio</option>
                   <option value="conduct">Conduta Inadequada</option>
                   <option value="other">Outro</option>
                 </select>
               </label>

               <label style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                 Local
                 <input 
                   type="text" 
                   value={occurrenceLocation} 
                   onChange={e=>setOccurrenceLocation(e.target.value)} 
                   placeholder="Ex: Peso livre, Esteira 3" 
                   required 
                   style={{ height: '50px', borderRadius: '10px', padding: '0 14px', background: 'var(--field)', color: 'var(--text)', border: '1px solid var(--line)', outline: 'none', fontSize: '14px' }}
                 />
               </label>

               <label style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                 Descrição
                 <textarea 
                   value={occurrenceDesc} 
                   onChange={e=>setOccurrenceDesc(e.target.value)} 
                   required 
                   placeholder="O que aconteceu? Seja o mais detalhado possível..." 
                   style={{ minHeight:'120px', padding: '14px', borderRadius: '10px', background: 'var(--field)', color: 'var(--text)', border: '1px solid var(--line)', fontFamily: 'inherit', resize: 'vertical', outline: 'none', fontSize: '14px' }}
                 />
               </label>

               {error && <div className="feedback feedback-error">{error}</div>}
               {message && <div className="feedback feedback-success">{message}</div>}
               
               <button className="submit-button" type="submit" disabled={busy} style={{ marginTop: '10px', height: '54px' }}>
                 Enviar Ocorrência
               </button>
             </form>
          </section>
        )}

        {/* ABA: DETALHES DO TREINO */}
        {currentTab === 'workout-details' && selectedWorkout && (
          <section style={{ paddingBottom: isWorkoutActive ? '100px' : '0' }}>
            {isWorkoutActive ? (
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', padding: '10px 0', borderBottom: '1px solid var(--line)' }}>
                <button onClick={() => { if(window.confirm("Sair do treino atual? O progresso será perdido.")) setIsWorkoutActive(false); }} style={{ background: 'transparent', border: 'none', color: 'var(--text)', fontSize: '20px', cursor: 'pointer' }}>←</button>
                <span style={{ fontSize: '16px', fontWeight: 'bold', color: 'var(--accent)' }}>{formatTime(workoutTimer)}</span>
                <span style={{ fontSize: '20px', color: 'var(--muted)' }}>📶</span>
              </div>
            ) : (
              <button onClick={() => setCurrentTab('workouts')} style={{ background: 'transparent', border: 'none', color: 'var(--accent)', marginBottom: '20px', fontSize: '14px', padding: 0 }}>← Voltar para Treinos</button>
            )}

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '10px', marginBottom: '20px' }}>
              <div>
                <h1 style={{ fontSize: '32px', marginBottom: '5px' }}>{selectedWorkout.name}</h1>
                <p style={{ color: 'var(--muted)', margin: 0 }}>{selectedWorkout.description}</p>
                {selectedWorkout.created_by && selectedWorkout.created_by !== user.id && selectedWorkout.creator?.full_name && (
                  <p style={{ color: 'var(--accent)', fontSize: '12px', fontWeight: 'bold', margin: '6px 0 0' }}>
                    Prescrito por Prof. {selectedWorkout.creator.full_name}
                  </p>
                )}
              </div>
              
              {!isWorkoutActive && selectedWorkout.user_id === user.id && (!selectedWorkout.created_by || selectedWorkout.created_by === user.id) && (
                <button onClick={openCatalog} className="submit-button" style={{ width: 'auto', padding: '0 15px', margin: 0 }}>
                  + Exercício
                </button>
              )}
            </div>

            {!isWorkoutActive && (
              <button onClick={() => { setIsWorkoutActive(true); setWorkoutTimer(0); setCompletedExercises([]); }} className="submit-button" style={{ width: '100%', marginBottom: '20px', height: '56px', fontSize: '16px' }}>
                INICIAR TREINO
              </button>
            )}

            {isAddingExercise && (
              <div className="adaptation-overlay" style={{ zIndex: 3000 }}>
                <div className="adaptation-content">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                    <h3 style={{ margin: 0 }}>Adicionar Exercício</h3>
                    <button onClick={() => { setIsAddingExercise(false); setSelectedCatalogEx(null); }} style={{ background: 'transparent', border: 'none', color: 'var(--muted)', fontSize: '20px', cursor: 'pointer' }}>✕</button>
                  </div>

                  {!selectedCatalogEx ? (
                    <>
                      <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '15px', marginBottom: '15px', borderBottom: '1px solid var(--line)' }}>
                        {['Todos', 'Peito', 'Costas', 'Pernas', 'Ombros', 'Bíceps', 'Tríceps', 'Abdômen'].map(group => (
                          <button key={group} onClick={() => setFilterGroup(group)} style={{ padding: '6px 14px', borderRadius: '20px', border: '1px solid', background: filterGroup === group ? 'var(--accent)' : 'transparent', color: filterGroup === group ? 'var(--accent-ink)' : 'var(--text)', borderColor: filterGroup === group ? 'var(--accent)' : 'var(--line)', fontSize: '12px', fontWeight: 'bold', cursor: 'pointer', whiteSpace: 'nowrap' }}>{group}</button>
                        ))}
                      </div>
                      <div style={{ maxHeight: '50vh', overflowY: 'auto' }}>
                        {catalogList.filter(ex => filterGroup === 'Todos' || ex.muscle_group === filterGroup).map(ex => (
                          <div key={ex.id} className="exercise-item" onClick={() => setSelectedCatalogEx(ex)} style={{ padding: '10px' }}>
                            <div className="exercise-info">
                              <div className="exercise-thumb" style={{ width: '48px', height: '48px' }}>
                                {ex.media_url ? (
                                  <img src={ex.media_url} alt={ex.name} onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'grid'; }} />
                                ) : null}
                                <div style={{ display: ex.media_url ? 'none' : 'grid', width: '100%', height: '100%', placeItems: 'center' }}>
                                  <IconDumbbell />
                                </div>
                              </div>
                              <div><h4 style={{ margin: 0, fontSize: '14px' }}>{ex.name}</h4><p style={{ margin: '2px 0 0', fontSize: '11px', color: 'var(--accent)' }}>{ex.muscle_group}</p></div>
                            </div>
                            <span style={{ color: 'var(--muted)' }}>+</span>
                          </div>
                        ))}
                      </div>
                    </>
                  ) : (
                    <form onSubmit={confirmAddExercise} className="auth-form">
                      <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '15px' }}>
                        <div className="exercise-thumb" style={{ width: '64px', height: '64px' }}>
                          {selectedCatalogEx.media_url ? <img src={selectedCatalogEx.media_url} alt={selectedCatalogEx.name} onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'grid'; }} /> : null}
                          <div style={{ display: selectedCatalogEx.media_url ? 'none' : 'grid', width: '100%', height: '100%', placeItems: 'center' }}><IconDumbbell /></div>
                        </div>
                        <div><h4 style={{ margin: 0, fontSize: '18px' }}>{selectedCatalogEx.name}</h4><p style={{ margin: 0, fontSize: '12px', color: 'var(--accent)' }}>{selectedCatalogEx.muscle_group}</p></div>
                      </div>
                      <div style={{ display: 'flex', gap: '10px' }}>
                        <label style={{ flex: 1 }}>Séries<input type="number" value={newExSets} onChange={e => setNewExSets(e.target.value)} required /></label>
                        <label style={{ flex: 1 }}>Repetições<input value={newExReps} onChange={e => setNewExReps(e.target.value)} required /></label>
                        <label style={{ flex: 1 }}>Descanso (s)<input type="number" value={newExRest} onChange={e => setNewExRest(e.target.value)} required /></label>
                      </div>
                      <div style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
                        <button className="submit-button" type="submit" disabled={busy} style={{ flex: 1 }}>Adicionar</button>
                        <button type="button" onClick={() => setSelectedCatalogEx(null)} className="submit-button" style={{ flex: 1, background: 'transparent', border: '1px solid var(--line)', color: 'var(--text)' }}>Voltar</button>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            )}

            <h3 style={{ marginTop: '20px' }}>{isWorkoutActive ? 'Exercícios do Treino' : 'Exercícios'}</h3>
            {exercises.length > 0 ? exercises.map(ex => {
              const isChecked = completedExercises.includes(ex.id);
              return (
                <div key={ex.id} className="exercise-item" style={{ background: isWorkoutActive ? 'var(--panel)' : 'var(--panel-2)', border: isChecked ? '1px solid var(--accent)' : '1px solid var(--line)', flexDirection: 'column', alignItems: 'stretch', padding: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', padding: '12px', cursor: 'pointer' }} onClick={() => !isWorkoutActive && openExercise(ex)}>
                    {isWorkoutActive && (
                      <div onClick={(e) => { e.stopPropagation(); toggleExerciseCheck(ex.id); }} style={{ width: '24px', height: '24px', borderRadius: '6px', border: isChecked ? 'none' : '2px solid var(--muted)', background: isChecked ? 'var(--accent)' : 'transparent', display: 'grid', placeItems: 'center', marginRight: '15px', cursor: 'pointer', color: 'var(--accent-ink)', fontWeight: 'bold' }}>
                        {isChecked && '✓'}
                      </div>
                    )}
                    <div className="exercise-info">
                      <div className="exercise-thumb">
                        {ex.media_url ? <img src={ex.media_url} alt={ex.name} style={{ opacity: isChecked ? 0.5 : 1 }} onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'grid'; }} /> : null}
                        <div style={{ display: ex.media_url ? 'none' : 'grid', width: '100%', height: '100%', placeItems: 'center' }}><IconDumbbell /></div>
                        <div className="thumb-badge">{ex.rest_time || 60}s</div>
                      </div>
                      <div>
                        <h4 style={{ margin: 0, fontSize: '15px', textDecoration: isChecked ? 'line-through' : 'none', color: isChecked ? 'var(--muted)' : 'var(--text)' }}>{ex.name}</h4>
                        <p style={{ margin: '4px 0 0', fontSize: '12px', color: 'var(--muted)' }}>{ex.sets} séries • {ex.reps}</p>
                      </div>
                    </div>
                    {!isWorkoutActive && <span style={{ color: 'var(--muted)', marginLeft: 'auto' }}>›</span>}
                  </div>
                </div>
              );
            }) : <p style={{ color: 'var(--muted)' }}>Nenhum exercício cadastrado neste treino.</p>}

            {isWorkoutActive && (
              <div style={{ position: 'fixed', bottom: 0, left: 0, right: 0, padding: '15px', background: 'var(--bg)', borderTop: '1px solid var(--line)', zIndex: 100 }}>
                <button onClick={finishWorkout} disabled={busy} className="submit-button" style={{ width: '100%', height: '56px', fontSize: '16px', margin: 0 }}>
                  Finalizar treino
                </button>
              </div>
            )}
          </section>
        )}

        {/* ABA: DETALHES DO EXERCÍCIO */}
        {currentTab === 'workout-details' && selectedExercise && (
          <div className="adaptation-overlay" onClick={() => setSelectedExercise(null)}>
            <div className="adaptation-content" onClick={e => e.stopPropagation()}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h2 style={{ margin: 0, fontSize: '24px' }}>{selectedExercise.name}</h2>
                <button onClick={() => setSelectedExercise(null)} style={{ background: 'transparent', border: 'none', color: 'var(--muted)', fontSize: '20px', cursor: 'pointer' }}>✕</button>
              </div>
              <div style={{ background: 'var(--panel-2)', borderRadius: '12px', height: '220px', marginBottom: '20px', overflow: 'hidden', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                {selectedExercise.media_url ? <img src={selectedExercise.media_url} alt={selectedExercise.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <span style={{ color: 'var(--muted)', fontSize: '13px' }}>Sem imagem</span>}
              </div>
              <div style={{ marginBottom: '20px' }}>
                <h4 style={{ margin: '0 0 5px' }}>Descrição</h4>
                <p style={{ fontSize: '13px', lineHeight: '1.6', color: 'var(--muted)', margin: 0 }}>Exercício para fortalecimento muscular, focado no movimento correto.</p>
              </div>
              {!showAdaptation ? (
                <button className="submit-button" onClick={() => setShowAdaptation(true)}>ADAPTAR EXERCÍCIO</button>
              ) : (
                <div>
                  <h3 style={{ fontSize: '16px', marginBottom: '15px', color: 'var(--accent)' }}>Selecione a necessidade:</h3>
                  {adaptations.length > 0 ? adaptations.map(ad => (
                    <div key={ad.id} style={{ marginBottom: '10px' }}>
                      <button className={`adaptation-btn ${expandedAdaptation === ad.id ? 'active' : ''}`} onClick={() => setExpandedAdaptation(expandedAdaptation === ad.id ? null : ad.id)}>
                        <span>{ad.disability_type === 'mobility' ? 'Mobilidade Reduzida' : ad.disability_type === 'visual' ? 'Deficiência Visual' : ad.disability_type === 'hearing' ? 'Deficiência Auditiva' : 'Deficiência Intelectual'}</span>
                        <span>{expandedAdaptation === ad.id ? '↑' : '→'}</span>
                      </button>
                      {expandedAdaptation === ad.id && <div className="adaptation-detail"><p style={{ margin: 0, fontSize: '13px', lineHeight: '1.6' }}>{ad.instructions}</p></div>}
                    </div>
                  )) : <p style={{ fontSize: '13px', color: 'var(--muted)' }}>Nenhuma adaptação específica.</p>}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ABA: PERFIL (UPLOAD DE FOTO NO STORAGE + DADOS + LOGOUT) */}
        {currentTab === 'profile' && !isWorkoutActive && (
          <section style={{ maxWidth: '600px' }}>
            <h1>Meu <em style={{color: 'var(--accent)'}}>Perfil.</em></h1>

            {/* Bloco de Foto de Perfil (Supabase Storage) */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', background: 'var(--panel)', border: '1px solid var(--line)', borderRadius: '14px', padding: '16px', marginTop: '20px', marginBottom: '20px' }}>
              <div style={{ width: '72px', height: '72px', borderRadius: '50%', overflow: 'hidden', background: 'var(--panel-2)', border: '2px solid var(--accent)', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
                {userAvatar ? (
                  <img src={userAvatar} alt="Foto de perfil" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  <span style={{ fontSize: '26px', fontWeight: 'bold', color: 'var(--accent)' }}>{firstName[0]}</span>
                )}
              </div>

              <div style={{ flex: 1 }}>
                <h4 style={{ margin: '0 0 4px', fontSize: '16px' }}>{profile?.full_name || firstName}</h4>
                <p style={{ margin: '0 0 10px', fontSize: '12px', color: 'var(--muted)' }}>{user?.email}</p>

                <label style={{ display: 'inline-block', padding: '8px 14px', borderRadius: '8px', background: 'var(--accent)', color: 'var(--accent-ink)', fontSize: '12px', fontWeight: 'bold', cursor: uploadingAvatar ? 'wait' : 'pointer' }}>
                  {uploadingAvatar ? 'Enviando foto...' : 'Alterar Foto de Perfil'}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarUpload}
                    disabled={uploadingAvatar}
                    style={{ display: 'none' }}
                  />
                </label>
              </div>
            </div>

            {error && <div className="feedback feedback-error" style={{ marginBottom: '12px' }}>{error}</div>}
            {message && <div className="feedback feedback-success" style={{ marginBottom: '12px' }}>{message}</div>}

            {isStaff ? (
              <div style={{ background: 'var(--panel)', border: '1px solid var(--line)', borderRadius: '12px', padding: '20px' }}>
                <p style={{ margin: '0 0 8px' }}><strong>Cargo:</strong> <span style={{ color: 'var(--accent)', textTransform: 'uppercase' }}>{isAdmin ? 'Administrador' : (myStaffInfo?.job_title || 'Colaborador')}</span></p>
                {isEmployee && myStaffInfo?.salary != null && (
                  <p style={{ margin: '0 0 20px' }}><strong>Remuneração:</strong> {formatCurrency(myStaffInfo.salary)}</p>
                )}
                <button className="submit-button" onClick={signOut} style={{ background: 'transparent', border: '1px solid var(--danger)', color: 'var(--danger)', marginTop: '12px' }}>
                  Sair da Conta
                </button>
              </div>
            ) : (
              <form onSubmit={saveStudentDetails} className="auth-form">
                <div style={{ display: 'flex', gap: '10px' }}>
                  <label style={{ flex: 1 }}>Peso (kg)<input type="number" step="0.1" value={weight} onChange={e => setWeight(e.target.value)} /></label>
                  <label style={{ flex: 1 }}>Altura (cm)<input type="number" value={height} onChange={e => setHeight(e.target.value)} /></label>
                </div>
                <div className="accessibility-section">
                  <h3>Necessidades Específicas</h3>
                  <div className="toggle-row"><span>Mobilidade Reduzida</span><label className="switch"><input type="checkbox" checked={hasMobility} onChange={e => setHasMobility(e.target.checked)} /><span className="slider"></span></label></div>
                  <div className="toggle-row"><span>Deficiência Visual</span><label className="switch"><input type="checkbox" checked={hasVisual} onChange={e => setHasVisual(e.target.checked)} /><span className="slider"></span></label></div>
                  <div className="toggle-row"><span>Deficiência Auditiva</span><label className="switch"><input type="checkbox" checked={hasHearing} onChange={e => setHasHearing(e.target.checked)} /><span className="slider"></span></label></div>
                  <div className="toggle-row"><span>Deficiência Intelectual</span><label className="switch"><input type="checkbox" checked={hasIntellectual} onChange={e => setHasIntellectual(e.target.checked)} /><span className="slider"></span></label></div>
                </div>
                <button className="submit-button" type="submit" disabled={busy}>Salvar Dados</button>
                <button
                  type="button"
                  onClick={signOut}
                  className="submit-button"
                  style={{ background: 'transparent', border: '1px solid var(--danger)', color: 'var(--danger)', marginTop: '6px' }}
                >
                  Sair da Conta
                </button>
              </form>
            )}
          </section>
        )}
      </main>

      {!isWorkoutActive && (
        <nav className="bottom-nav">
          <NavItems currentTab={currentTab} setCurrentTab={setCurrentTab} role={profile?.role} isSidebar={false} clearFeedback={clearFeedback} />
        </nav>
      )}
    </div>
  )
}

// ================= COMPONENTES AUXILIARES =================
function NavItems({ currentTab, setCurrentTab, role, isSidebar, clearFeedback }) {
  const go = (tab) => {
    if (clearFeedback) clearFeedback();
    setCurrentTab(tab);
  };

  if (role === 'admin') {
    return (
      <>
        <button className={`nav-item ${currentTab === 'admin-dashboard' ? 'active' : ''}`} onClick={() => go('admin-dashboard')}><IconHome /> <span>Painel</span></button>
        <button className={`nav-item ${currentTab === 'admin-people' ? 'active' : ''}`} onClick={() => go('admin-people')}><IconUsers /> <span>Pessoas</span></button>
        <button className={`nav-item ${currentTab === 'admin-reports' ? 'active' : ''}`} onClick={() => go('admin-reports')}><IconChart /> <span>Ocorrências</span></button>
        <button className={`nav-item ${currentTab === 'admin-manage' ? 'active' : ''}`} onClick={() => go('admin-manage')}><IconPlusSquare /> <span>Gerenciar</span></button>
        <button className={`nav-item ${currentTab === 'schedule' ? 'active' : ''}`} onClick={() => go('schedule')}><IconCalendar /> <span>Agenda</span></button>
        <button className={`nav-item ${currentTab === 'profile' ? 'active' : ''}`} onClick={() => go('profile')}><IconUser /> <span>Perfil</span></button>
      </>
    );
  }

  if (role === 'employee') {
    return (
      <>
        <button className={`nav-item ${currentTab === 'emp-dashboard' ? 'active' : ''}`} onClick={() => go('emp-dashboard')}><IconHome /> <span>Turno</span></button>
        <button className={`nav-item ${currentTab === 'emp-students' ? 'active' : ''}`} onClick={() => go('emp-students')}><IconUsers /> <span>Alunos</span></button>
        <button className={`nav-item ${currentTab === 'admin-reports' ? 'active' : ''}`} onClick={() => go('admin-reports')}><IconChart /> <span>Ocorrências</span></button>
        <button className={`nav-item ${currentTab === 'admin-manage' ? 'active' : ''}`} onClick={() => go('admin-manage')}><IconPlusSquare /> <span>Conteúdo</span></button>
        <button className={`nav-item ${currentTab === 'schedule' ? 'active' : ''}`} onClick={() => go('schedule')}><IconCalendar /> <span>Agenda</span></button>
        <button className={`nav-item ${currentTab === 'profile' ? 'active' : ''}`} onClick={() => go('profile')}><IconUser /> <span>Perfil</span></button>
      </>
    );
  }

  return (
    <>
      <button className={`nav-item ${currentTab === 'home' ? 'active' : ''}`} onClick={() => go('home')}><IconHome /> <span>Início</span></button>
      <button className={`nav-item ${currentTab === 'workouts' || currentTab === 'workout-details' ? 'active' : ''}`} onClick={() => go('workouts')}><IconDumbbell /> <span>Treinos</span></button>
      <button className={`nav-item ${currentTab === 'schedule' ? 'active' : ''}`} onClick={() => go('schedule')}><IconCalendar /> <span>Agenda</span></button>
      <button className={`nav-item ${currentTab === 'profile' ? 'active' : ''}`} onClick={() => go('profile')}><IconUser /> <span>Perfil</span></button>
    </>
  );
}

function Brand() {
  return <div className="brand-lockup"><span className="brand-symbol"><span /><span /><span /></span><span className="brand-word">INCLUA<span className="brand-period">.</span></span></div>
}

function GoogleMark() {
  return <svg viewBox="0 0 48 48" aria-hidden="true" style={{width:'20px', height:'20px'}}><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.25 5.48-4.73 7.18l7.65 5.94c4.47-4.13 7.12-10.2 7.12-17.59Z"/><path fill="#FBBC05" d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.76-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.87.93 7.52 2.56 10.78l7.97-6.19Z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.91-5.86l-7.65-5.94c-2.13 1.45-4.89 2.3-8.26 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z"/></svg>
}

function IconHome() { return <svg viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg> }
function IconDumbbell() { return <svg viewBox="0 0 24 24" style={{width:'24px',height:'24px',color:'var(--muted)'}}><path d="M6.5 6.5h11M6.5 17.5h11M6 9v6M18 9v6"/><rect x="2" y="7" width="4" height="10" rx="1"/><rect x="18" y="7" width="4" height="10" rx="1"/></svg> }
function IconCalendar() { return <svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg> }
function IconCalendarGreen() { return <svg viewBox="0 0 24 24" style={{width:'18px',height:'18px',fill:'none',stroke:'var(--accent)',strokeWidth:2,strokeLinecap:'round',strokeLinejoin:'round',background:'transparent',flexShrink:0}}><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg> }
function IconUser() { return <svg viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg> }
function IconShield() { return <svg viewBox="0 0 24 24" style={{width: '24px', height: '24px'}}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4" stroke="var(--accent)" strokeWidth="2"/></svg> }
function IconMap() { return <svg viewBox="0 0 24 24" style={{width: '40px', height: '40px', color: 'var(--accent)', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round'}}><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/></svg> }
function IconChart() { return <svg viewBox="0 0 24 24"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg> }
function IconUsers() { return <svg viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg> }
function IconPlusSquare() { return <svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg> }