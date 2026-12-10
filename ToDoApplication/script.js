document.getElementById("form").addEventListener("submit", function (event) {
  event.preventDefault();

  let task = document.getElementById("task").value.trim();

  const list = document.getElementById("ol");

  if (task === "") {
    alert("Please enter a task carefully");
    return;
  }

  const li = document.createElement("li");

  list.type = "A";

  li.style.border = "2px solid red";
  li.style.padding = "10px";
  li.style.margin = "5px";

  li.textContent = task;

  // Create Delete button
  const del = document.createElement("button");

  del.type = "button";
  del.textContent = "Delete";
  del.style.margin = "10px";

  // Delete functionality
  del.addEventListener("click", function () {
    li.remove();
  });

  // Add button inside list item
  li.appendChild(del);

  // Add list item to ordered list
  list.appendChild(li);

  // Clear input
  document.getElementById("task").value = "";
});
