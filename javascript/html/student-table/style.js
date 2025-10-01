
 let totalMarksEntered = 0;
 let totalMarksObtained = 0;
 let anyFail = false;

function addSubjects() {
  const subjectRows = document.querySelectorAll(".subject-row");
  subjectRows.forEach(row => {
    const subject = row.querySelector(".subject").value;
    const totalMarks = parseInt(row.querySelector(".totalMarks").value);
    const marksObtained = parseInt(row.querySelector(".marks").value);

      if (subject === "" || isNaN(totalMarks) || isNaN(marksObtained)) {
        alert("Please fill in all fields correctly.");
      return;
     }

       const result = marksObtained >= totalMarks * 0.33 ? "Pass" : "Fail"; 

  const table = document.getElementById("marksTable").getElementsByTagName('tbody')[0];
  const newRow = table.insertRow();

        newRow.innerHTML = `
         <td>${subject}</td>
        <td>${totalMarks}</td>
       <td>${marksObtained}</td>
      <td>${result}</td> `;

    if (result === "Fail") {
      anyFail = true;
    }

    
     totalMarksEntered += totalMarks;
     totalMarksObtained += marksObtained;
      });

  updateFinalResult();
   }

   function updateFinalResult() {
   const passPercentage = (totalMarksObtained / totalMarksEntered) * 100;
   const finalResult = anyFail ? "Fail" : (passPercentage >= 33 ? "Pass" : "Fail");

    document.getElementById("finalResult").textContent = `Final Result: ${finalResult} (${passPercentage.toFixed(2)}%)`;
    document.getElementById("totalMarksDisplay").textContent = `Total Marks: ${totalMarksEntered}, =>: ${totalMarksObtained}`;
}