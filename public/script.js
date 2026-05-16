const noteInput =
  document.getElementById("noteInput");

const saveBtn =
  document.getElementById("saveBtn");

const notesContainer =
  document.getElementById("notesContainer");


// LOAD NOTES WHEN PAGE OPENS

window.onload = fetchNotes;


// SAVE NOTE

saveBtn.addEventListener("click", async () => {

  const content = noteInput.value.trim();

  if(content === ""){

    alert("Please Enter a Note");

    return;
  }

  try{

    const response =
      await fetch("/api/notes", {

      method:"POST",

      headers:{
        "Content-Type":"application/json"
      },

      body:JSON.stringify({ content })

    });

    const data =
      await response.json();

    alert(data.message);

    noteInput.value = "";

    fetchNotes();

  }
  catch(error){

    console.log(error);

    alert("Error Saving Note");
  }

});


// FETCH NOTES

async function fetchNotes(){

  try{

    const response =
      await fetch("/api/notes");

    const notes =
      await response.json();

    notesContainer.innerHTML = "";

    notes.forEach(note => {

      const noteDiv =
        document.createElement("div");

      noteDiv.classList.add("note");

      noteDiv.innerText =
        note.content;

      notesContainer.appendChild(noteDiv);

    });

  }
  catch(error){

    console.log(error);
  }

}