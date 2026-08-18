// ================================
// Navigation
// ================================

function showSection(sectionId, clickedItem) {

    // Hide all sections
    const sections = document.querySelectorAll(".section");

    sections.forEach(function(section) {
        section.classList.remove("active-section");
    });

    // Show selected section
    const selectedSection = document.getElementById(sectionId);

    if (selectedSection) {
        selectedSection.classList.add("active-section");
    }

    // Remove active from menu
    const menuItems = document.querySelectorAll(".menu li");

    menuItems.forEach(function(item) {
        item.classList.remove("active");
    });

    // Add active to clicked menu
    if (clickedItem) {
        clickedItem.classList.add("active");
    }
}


// ================================
// Student Search
// ================================

function searchStudents() {

    const input = document.getElementById("studentSearch");

    const filter = input.value.toLowerCase();

    const table = document.getElementById("studentTable");

    const rows = table.getElementsByTagName("tr");

    for (let i = 1; i < rows.length; i++) {

        const rowText = rows[i].innerText.toLowerCase();

        if (rowText.includes(filter)) {
            rows[i].style.display = "";
        } else {
            rows[i].style.display = "none";
        }
    }
}


// ================================
// Student Modal
// ================================

function openStudentModal() {

    const modal = document.getElementById("studentModal");

    modal.style.display = "flex";
}


function closeStudentModal() {

    const modal = document.getElementById("studentModal");

    modal.style.display = "none";
}


// Close modal when clicking outside

window.onclick = function(event) {

    const modal = document.getElementById("studentModal");

    if (event.target === modal) {
        modal.style.display = "none";
    }
};


// ================================
// Add Student
// ================================

function addStudent(event) {

    event.preventDefault();

    const name = document.getElementById("newName").value;

    const email = document.getElementById("newEmail").value;

    const department =
        document.getElementById("newDepartment").value;

    const year =
        document.getElementById("newYear").value;


    const table =
        document.getElementById("studentTable")
        .getElementsByTagName("tbody")[0];


    // Generate Student ID

    const studentNumber =
        106 + table.rows.length;

    const studentID =
        "ST" + studentNumber;


    // Create row

    const newRow = table.insertRow();


    newRow.innerHTML = `

        <td>${studentID}</td>

        <td>${name}</td>

        <td>${email}</td>

        <td>${department}</td>

        <td>${year}</td>

        <td>100%</td>

        <td>
            <span class="status active">
                Active
            </span>
        </td>

    `;


    // Update dashboard student count

    const countElement =
        document.getElementById("studentCount");

    let currentCount =
        parseInt(countElement.innerText);

    countElement.innerText =
        currentCount + 1;


    // Clear form

    document.getElementById("newName").value = "";

    document.getElementById("newEmail").value = "";

    document.getElementById("newDepartment").value = "";

    document.getElementById("newYear").value = "";


    // Close modal

    closeStudentModal();


    alert("Student added successfully!");
}


// ================================
// Student Chart
// ================================

const studentChartContext =
    document.getElementById("studentChart");


const studentChart =
    new Chart(studentChartContext, {

        type: "bar",

        data: {

            labels: [
                "CSE",
                "AIML",
                "ECE",
                "IT",
                "ME",
                "CE"
            ],

            datasets: [

                {
                    label: "Students",

                    data: [
                        420,
                        210,
                        250,
                        220,
                        150,
                        120
                    ]
                }

            ]

        },

        options: {

            responsive: true,

            plugins: {

                legend: {
                    display: false
                }

            },

            scales: {

                y: {
                    beginAtZero: true
                }

            }

        }

    });


// ================================
// Update Chart
// ================================

function updateChart() {

    const year =
        document.getElementById("chartYear").value;


    let data;


    if (year === "2026") {

        data = [
            420,
            210,
            250,
            220,
            150,
            120
        ];

    }

    else if (year === "2025") {

        data = [
            390,
            190,
            230,
            200,
            140,
            110
        ];

    }

    else {

        data = [
            350,
            170,
            210,
            180,
            130,
            100
        ];

    }


    studentChart.data.datasets[0].data =
        data;

    studentChart.update();
}


// ================================
// Department Chart
// ================================

const departmentContext =
    document.getElementById("departmentChart");


new Chart(departmentContext, {

    type: "doughnut",

    data: {

        labels: [
            "CSE",
            "AIML",
            "ECE",
            "IT",
            "ME",
            "CE"
        ],

        datasets: [

            {

                data: [
                    420,
                    210,
                    250,
                    220,
                    150,
                    120
                ]

            }

        ]

    },

    options: {

        responsive: true,

        plugins: {

            legend: {
                position: "bottom"
            }

        }

    }

});