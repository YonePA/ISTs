document.addEventListener("DOMContentLoaded", () => {
  const startScreen = document.getElementById("startScreen");
  const quizContainer = document.getElementById("quizContainer");
  const resultContainer = document.getElementById("resultContainer");
  const questionText = document.getElementById("questionText");
  const answersDiv = document.getElementById("answers");
  const scoreText = document.getElementById("score");
  const startBtn = document.getElementById("startBtn");
  const restartBtn = document.getElementById("restartBtn");
  const timerDiv = document.getElementById("timer");
  const timeLeftSpan = document.getElementById("timeLeft");
  const correctSound = document.getElementById("correctSound");
  const wrongSound = document.getElementById("wrongSound");
  const soundToggle = document.getElementById("soundToggle");

  let questions = [];
  let currentQuestion = 0;
  let score = 0;
  let timer = null;
  let timeLeft = 0;
  let playerName = "";
  let timerMode = "none";
  let soundOn = true;

  // Perguntas sobre ISTs
  questions = [
    {question:"O que significa a sigla IST?",options:["Infecções Sexuais Tratáveis","Infecções Sexualmente Transmissíveis","Infecções Sistêmicas Transitórias","Infecções Sem Tratamento"],answer:1},
    {question:"Qual é a principal via de transmissão das ISTs?",options:["Contato respiratório","Contato sanguíneo","Contato sexual","Contato cutâneo"],answer:2},
    {question:"Qual dessas ISTs é causada por uma bactéria?",options:["Hepatite B","Herpes genital","Sífilis","HPV"],answer:2},
    {question:"O agente causador da sífilis é:",options:["Treponema pallidum","Neisseria gonorrhoeae","Chlamydia trachomatis","Herpes simplex"],answer:0},
    {question:"Qual dessas ISTs é viral?",options:["Gonorreia","Sífilis","Clamídia","HIV/AIDS"],answer:3},
    {question:"O preservativo é eficaz contra:",options:["Apenas HIV","Todas as ISTs","Apenas sífilis e gonorreia","Nenhuma IST"],answer:1},
    {question:"Qual é o principal sintoma da gonorreia em homens?",options:["Coceira intensa","Corrimento uretral purulento","Dor abdominal","Feridas genitais"],answer:1},
    {question:"A clamídia pode causar:",options:["Infertilidade","Hepatite","Herpes labial","HIV"],answer:0},
    {question:"O HPV está relacionado ao câncer de:",options:["Pele","Pulmão","Colo do útero","Estômago"],answer:2},
    {question:"O HIV ataca principalmente:",options:["Glóbulos vermelhos","Sistema nervoso","Células de defesa (linfócitos T)","Coração"],answer:2},
    {question:"Qual é o principal modo de prevenção das ISTs?",options:["Vacinação","Uso de preservativos","Evitar alimentos crus","Tomar antibióticos"],answer:1},
    {question:"O herpes genital é causado por:",options:["Vírus","Bactéria","Fungo","Protozoário"],answer:0},
    {question:"A sífilis congênita ocorre quando:",options:["A mãe transmite sífilis ao bebê","A criança pega sífilis na escola","O bebê tem baixa imunidade","O pai tem sífilis"],answer:0},
    {question:"Qual exame confirma HIV?",options:["Papanicolau","Teste rápido de HIV","Raio X","Hemograma"],answer:1},
    {question:"A gonorreia é causada por:",options:["Neisseria gonorrhoeae","Treponema pallidum","Chlamydia trachomatis","HPV"],answer:0},
    {question:"O corrimento esverdeado e com mau cheiro é típico de:",options:["Candidíase","Tricomoníase","Herpes","HPV"],answer:1},
    {question:"O HPV pode causar verrugas em:",options:["Mãos","Pés","Genitais","Face"],answer:2},
    {question:"A clamídia é causada por:",options:["Bactéria","Vírus","Fungo","Protozoário"],answer:0},
    {question:"O teste do Papanicolau detecta:",options:["Gonorreia","Sífilis","Lesões causadas pelo HPV","Hepatite"],answer:2},
    {question:"A hepatite B pode ser transmitida por:",options:["Picada de mosquito","Contato sexual e sangue","Aperto de mão","Espirro"],answer:1},
    {question:"O herpes genital tem cura definitiva?",options:["Sim","Não","Depende da idade","Apenas em homens"],answer:1},
    {question:"Qual IST é caracterizada por úlceras indolores?",options:["Sífilis primária","Herpes","Candidíase","Tricomoníase"],answer:0},
    {question:"A gonorreia sem tratamento pode causar:",options:["Infertilidade","Câncer","Diabetes","Hipertensão"],answer:0},
    {question:"O uso correto do preservativo inclui:",options:["Colocar após a penetração","Usar o mesmo em várias relações","Usar em todas as relações","Lavar e reutilizar"],answer:2},
    {question:"Qual IST pode ser prevenida por vacina?",options:["HPV e Hepatite B","Sífilis e Gonorreia","HIV e Herpes","Tricomoníase e Candidíase"],answer:0},
    {question:"A candidíase é causada por:",options:["Bactéria","Fungo","Vírus","Protozoário"],answer:1},
    {question:"O HIV pode ser transmitido por:",options:["Sangue, sêmen e leite materno","Suor","Saliva","Lágrimas"],answer:0},
    {question:"O uso de drogas injetáveis aumenta o risco de:",options:["Apenas hepatite","Hepatite e HIV","Herpes","HPV"],answer:1},
    {question:"As ISTs podem ser assintomáticas?",options:["Sim","Não","Apenas em homens","Apenas em mulheres"],answer:0},
    {question:"A infecção pelo HPV pode ser:",options:["Assintomática","Letal","Transmissível apenas por sangue","Curada com antibiótico"],answer:0},
    {question:"Qual exame detecta sífilis?",options:["VDRL","Hemograma","Glicemia","ECG"],answer:0},
    {question:"O herpes genital tem períodos de:",options:["Atividade e latência","Cura total","Imunidade","Inatividade permanente"],answer:0},
    {question:"As ISTs podem causar infertilidade feminina por:",options:["Infecção nas trompas","Alteração hormonal","Menopausa precoce","Falta de ferro"],answer:0},
    {question:"A tricomoníase é causada por um:",options:["Protozoário","Fungo","Vírus","Bactéria"],answer:0},
    {question:"O HIV pode ser prevenido por:",options:["Uso de preservativo e PrEP","Vacina","Antibiótico","Vitamina C"],answer:0},
    {question:"A clamídia não tratada pode causar:",options:["Doença inflamatória pélvica","Bronquite","Anemia","Câncer de pele"],answer:0},
    {question:"A sífilis tem cura com:",options:["Penicilina","Vacina","Antiviral","Analgésico"],answer:0},
    {question:"A principal forma de transmissão do HPV é:",options:["Contato sexual","Saliva","Picada de mosquito","Beijo no rosto"],answer:0},
    {question:"O corrimento branco e espesso indica:",options:["Candidíase","Gonorreia","Sífilis","Hepatite"],answer:0},
    {question:"O HIV destrói o sistema:",options:["Imunológico","Nervoso","Digestivo","Muscular"],answer:0},
    {question:"O preservativo feminino é uma:",options:["Vacina","Barreira física","Pomada","Pílula"],answer:1},
    {question:"Qual IST pode ser transmitida pelo parto?",options:["Sífilis","Câncer","Gripe","Tuberculose"],answer:0},
    {question:"Qual IST pode causar feridas doloridas?",options:["Herpes","Hepatite","Candidíase","HPV"],answer:0},
    {question:"Qual IST pode permanecer no corpo sem sintomas por anos?",options:["Sífilis","Hepatite B","Ambas","Nenhuma"],answer:2},
    {question:"A candidíase pode ser favorecida por:",options:["Uso de antibióticos","Atividade física","Água fria","Excesso de frutas"],answer:0},
    {question:"O HIV é um:",options:["Retrovírus","Bactéria","Fungo","Parasita"],answer:0},
    {question:"O teste rápido de sífilis detecta:",options:["Anticorpos contra Treponema pallidum","A presença de HIV","Fungos","Células T"],answer:0},
    {question:"A vacina contra o HPV é indicada para:",options:["Meninos e meninas","Somente meninas","Apenas adultos","Apenas idosos"],answer:0},
    {question:"O corrimento amarelo-esverdeado é típico de:",options:["Tricomoníase","Herpes","Sífilis","Hepatite"],answer:0},
    {question:"A camisinha deve ser guardada:",options:["Em local fresco e seco","No bolso apertado","No carro ao sol","Na carteira"],answer:0},
    {question:"O uso de lubrificante à base de óleo pode:",options:["Romper o preservativo","Aumentar a proteção","Evitar alergias","Melhorar o látex"],answer:0},
    {question:"O HIV se transmite através de:",options:["Sangue e fluidos corporais","Respiração","Suor","Contato com objetos"],answer:0},
    {question:"A profilaxia pós-exposição (PEP) deve ser feita até:",options:["72 horas","7 dias","24 horas","1 semana"],answer:0},
    {question:"O HPV pode causar:",options:["Verrugas genitais","Cárie dentária","Cistite","Anemia"],answer:0},
    {question:"O herpes pode ser transmitido mesmo sem sintomas?",options:["Sim","Não","Apenas durante crises","Apenas em homens"],answer:0},
    {question:"A clamídia pode ser prevenida com:",options:["Uso de camisinha","Antibiótico diário","Vacina","Evitar frutas"],answer:0},
    {question:"O HPV pode ser curado com:",options:["Não há cura, apenas controle","Antibiótico","Anti-inflamatório","Vacina terapêutica"],answer:0},
    {question:"O HIV causa:",options:["Imunodeficiência","Hipertensão","Diabetes","Câncer"],answer:0},
    {question:"A tricomoníase é mais comum em:",options:["Mulheres","Homens","Crianças","Idosos"],answer:0}
  ];

  // Função iniciar quiz
  startBtn.addEventListener("click", () => {
    playerName = document.getElementById("playerName").value.trim();
    const questionCount = parseInt(document.getElementById("questionCount").value);
    timerMode = document.getElementById("timerSelect").value;
    soundOn = soundToggle.checked;

    if (!playerName) {
      document.getElementById("infoMessage").innerText = "Por favor, digite seu nome para iniciar.";
      return;
    }

    document.getElementById("infoMessage").innerText = "";

    const shuffled = [...questions].sort(() => 0.5 - Math.random());
    questions = shuffled.slice(0, questionCount);

    startScreen.style.display = "none";
    quizContainer.style.display = "block";
    currentQuestion = 0;
    score = 0;
    showQuestion();
  });

  // Mostrar questão
  function showQuestion() {
    clearInterval(timer);
    timerDiv.style.display = timerMode === "none" ? "none" : "block";
    if (timerMode !== "none") {
      timeLeft = parseInt(timerMode);
      timeLeftSpan.textContent = timeLeft;
      timer = setInterval(() => {
        timeLeft--;
        timeLeftSpan.textContent = timeLeft;
        if (timeLeft <= 0) {
          clearInterval(timer);
          nextQuestion();
        }
      }, 1000);
    }

    const q = questions[currentQuestion];
    questionText.textContent = `${currentQuestion + 1}. ${q.question}`;
    answersDiv.innerHTML = "";

    q.options.forEach((opt, idx) => {
      const btn = document.createElement("button");
      btn.classList.add("answer");
      btn.textContent = opt;
      btn.addEventListener("click", () => checkAnswer(idx));
      answersDiv.appendChild(btn);
    });
  }

  // Verificar resposta
  function checkAnswer(choice) {
    clearInterval(timer);
    const q = questions[currentQuestion];
    const buttons = document.querySelectorAll(".answer");
    buttons.forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === q.answer) btn.classList.add("correct");
      else if (idx === choice && idx !== q.answer) btn.classList.add("wrong");
    });
    if (choice === q.answer) {
      score++;
      if (soundOn) correctSound.play();
    } else {
      if (soundOn) wrongSound.play();
    }
    setTimeout(nextQuestion, 800);
  }

  // Próxima questão
  function nextQuestion() {
    currentQuestion++;
    if (currentQuestion < questions.length) {
      showQuestion();
    } else {
      endQuiz();
    }
  }

  // Finalizar
  function endQuiz() {
    quizContainer.style.display = "none";
    resultContainer.style.display = "block";
    scoreText.textContent = `${playerName}, você acertou ${score} de ${questions.length} perguntas!`;
  }

  restartBtn.addEventListener("click", () => {
    resultContainer.style.display = "none";
    startScreen.style.display = "block";
  });
});
