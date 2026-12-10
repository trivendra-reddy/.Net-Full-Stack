document.getElementById("btn").addEventListener("click", () => {
  const s1 = Number(document.getElementById("1").value);
  const s2 = Number(document.getElementById("2").value);
  const s3 = Number(document.getElementById("3").value);
  const name = document.getElementById("name").value;

  let total = s1 + s2 + s3;
  let avg = total / 3;

  document.getElementById("para").textContent =
    `name = ${name},total=${total}, avg= ${avg} `;
  if (avg >= 35) {
    document.getElementById("para1").textContent = "Passed";
  } else {
    document.getElementById("para1").textContent = "Failed";
  }
});
