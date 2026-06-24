// =======================
// TASK MANAGER
// =======================

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {

    let taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {

        let li = document.createElement("li");

        li.innerHTML = `
            <span style="
            text-decoration:${task.completed ? "line-through" : "none"};
            ">
            ${task.text}
            </span>

            <div>
                <button onclick="toggleTask(${index})">
                    ${task.completed ? "Undo" : "Done"}
                </button>

                <button onclick="deleteTask(${index})">
                    Delete
                </button>
            </div>
        `;

        taskList.appendChild(li);
    });

    updateAnalytics();
}

function addTask() {

    let input = document.getElementById("taskInput");

    if (input.value.trim() === "") {
        alert("Enter a task");
        return;
    }

    tasks.push({
        text: input.value,
        completed: false
    });

    input.value = "";

    saveTasks();
    renderTasks();
}

function toggleTask(index) {

    tasks[index].completed =
    !tasks[index].completed;

    saveTasks();
    renderTasks();
}

function deleteTask(index) {

    tasks.splice(index, 1);

    saveTasks();
    renderTasks();
}


// =======================
// NOTES
// =======================

let notes =
JSON.parse(localStorage.getItem("notes")) || [];

function saveNote() {

    let noteInput =
    document.getElementById("noteInput");

    if(noteInput.value.trim()===""){
        alert("Write a note first");
        return;
    }

    notes.push(noteInput.value);

    localStorage.setItem(
        "notes",
        JSON.stringify(notes)
    );

    noteInput.value="";

    renderNotes();
}

function renderNotes(){

    let container =
    document.getElementById(
        "notesContainer"
    );

    container.innerHTML="";

    notes.forEach((note,index)=>{

        let div =
        document.createElement("div");

        div.classList.add("note");

        div.innerHTML=`
            <p>${note}</p>
            <button onclick="deleteNote(${index})">
            Delete
            </button>
        `;

        container.appendChild(div);
    });
}

function deleteNote(index){

    notes.splice(index,1);

    localStorage.setItem(
        "notes",
        JSON.stringify(notes)
    );

    renderNotes();
}


// =======================
// GOAL
// =======================

function saveGoal(){

    let goal=
    document.getElementById("goalInput").value;

    localStorage.setItem("goal",goal);

    document.getElementById(
        "goalText"
    ).innerText=
    "Today's Goal: "+goal;
}


// =======================
// DARK MODE
// =======================

let darkBtn =
document.getElementById(
    "darkModeBtn"
);

if(
localStorage.getItem("theme")
==="dark"
){
    document.body.classList.add("dark");
}

darkBtn.addEventListener(
    "click",
    ()=>{

        document.body.classList.toggle(
            "dark"
        );

        if(
        document.body.classList.contains(
            "dark"
        )
        ){
            localStorage.setItem(
                "theme",
                "dark"
            );
        }
        else{
            localStorage.setItem(
                "theme",
                "light"
            );
        }
    }
);


// =======================
// POMODORO TIMER
// =======================

let time = 1500;
let timer;

function updateTimer(){

    let minutes =
    Math.floor(time/60);

    let seconds =
    time%60;

    document.getElementById(
        "timerDisplay"
    ).innerText=
    `${minutes.toString().padStart(2,"0")}:${seconds.toString().padStart(2,"0")}`;
}

function startTimer(){

    clearInterval(timer);

    timer=setInterval(()=>{

        if(time>0){

            time--;

            updateTimer();
        }
        else{

            alert(
                "Pomodoro Complete 🎉"
            );

            clearInterval(timer);
        }

    },1000);
}

function pauseTimer(){

    clearInterval(timer);
}

function resetTimer(){

    clearInterval(timer);

    time=1500;

    updateTimer();
}


// =======================
// AI STUDY PLANNER
// =======================

function generatePlan(){

    let subject=
    document.getElementById(
        "subject"
    ).value;

    let hours=
    document.getElementById(
        "hours"
    ).value;

    let output=
    document.getElementById(
        "planOutput"
    );

    if(
    subject==="" ||
    hours===""){
        output.innerHTML=
        "Enter subject and hours";
        return;
    }

    output.innerHTML=`
    <h3>Study Plan</h3>

    <p>
    Study <b>${subject}</b>
    for <b>${hours}</b> hours.
    </p>

    <p>
    Break it into:
    </p>

    <ul>
      <li>Revision - 30%</li>
      <li>Practice - 50%</li>
      <li>Mock Test - 20%</li>
    </ul>
    `;
}


// =======================
// ANALYTICS
// =======================

function updateAnalytics(){

    let total =
    tasks.length;

    let completed =
    tasks.filter(
        task=>task.completed
    ).length;

    let productivity =
    total===0
    ?0
    :Math.round(
        (completed/total)*100
    );

    document.getElementById(
        "totalTasks"
    ).innerText=total;

    document.getElementById(
        "completedTasks"
    ).innerText=completed;

    document.getElementById(
        "productivity"
    ).innerText=
    productivity+"%";

    document.getElementById(
        "streakCount"
    ).innerText=
    completed;

    document.getElementById("progressBar").style.width =
productivity + "%";
}


// =======================
// INITIAL LOAD
// =======================

window.onload=()=>{

    renderTasks();

    renderNotes();

    updateTimer();

    let savedGoal=
    localStorage.getItem(
        "goal"
    );

    if(savedGoal){

        document.getElementById(
            "goalText"
        ).innerText=
        "Today's Goal: "+
        savedGoal;
            }

};
// Export Notes

function exportNotes(){

    let text = notes.join("\n\n");

    let blob = new Blob(
        [text],
        {type:"text/plain"}
    );

    let a =
    document.createElement("a");

    a.href =
    URL.createObjectURL(blob);

    a.download =
    "LearnHubNotes.txt";

    a.click();
}


// Focus Mode

function focusMode(){

    if(!document.fullscreenElement){
        document.documentElement.requestFullscreen();
    }
    else{
        document.exitFullscreen();
    }
}