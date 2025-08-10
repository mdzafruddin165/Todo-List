const submitBtn = document.getElementById("submit");
const deleteBtn = document.getElementById("deleteBtn");
const titleInput = document.getElementById("title");
const descInput = document.getElementById("desc");
const todoDiv = document.getElementById("todo");

submitBtn.addEventListener("click", (e) => {
    e.preventDefault();
    const title = titleInput.value;
    const desc = descInput.value;
    localStorage.setItem("todo", JSON.stringify({ title, desc }));
    todoDiv.innerHTML = `
        <h1>${title}</h1>
        <p>${desc}</p>
    `;
    titleInput.value = "";
    descInput.value = "";
});

deleteBtn.addEventListener("click", (e) => {
    e.preventDefault();
    localStorage.removeItem("todo");
    todoDiv.innerHTML = "";
});