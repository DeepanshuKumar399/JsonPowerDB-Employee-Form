const BASE_URL  = "http://api.login2explore.com:5577";
const DB_NAME   = "EMPLOYEE-DB";
const REL_NAME  = "EMPLOYEE-TABLE";
const TOKEN     = "90934471|-31949236182065075|90960197"; // replace with your connection token

let curRecNo = null; // holds the record number of the fetched record

/* ── helpers ── */
function getFormData() {
  return {
    empId:     $("#empId").val().trim(),
    empName:   $("#empName").val().trim(),
    empEmail:  $("#empEmail").val().trim(),
    empMobile: $("#empMobile").val().trim(),
    empSalary: $("#empSalary").val().trim()
  };
}

function fillForm(data) {
  $("#empName").val(data.empName);
  $("#empEmail").val(data.empEmail);
  $("#empMobile").val(data.empMobile);
  $("#empSalary").val(data.empSalary);
}

function resetForm() {
  $("#empForm")[0].reset();
  curRecNo = null;
  setFormState("empty");
}

// States: "empty" | "found" | "new"
function setFormState(state) {
  const fields = ["#empName", "#empEmail", "#empMobile", "#empSalary"];

  if (state === "empty") {
    fields.forEach(f => $(f).prop("disabled", true).val(""));
    $("#btnSave, #btnUpdate, #btnDelete").prop("disabled", true);
    $("#empId").prop("disabled", false);
  } else if (state === "new") {
    fields.forEach(f => $(f).prop("disabled", false));
    $("#btnSave").prop("disabled", false);
    $("#btnUpdate, #btnDelete").prop("disabled", true);
  } else if (state === "found") {
    fields.forEach(f => $(f).prop("disabled", false));
    $("#btnUpdate, #btnDelete").prop("disabled", false);
    $("#btnSave").prop("disabled", true);
    $("#empId").prop("disabled", true);
  }
}

/* ── look up employee when ID field loses focus ── */
$("#empId").on("blur", function () {
  const id = $(this).val().trim();
  if (!id) return;

  const req = createFIND_RECORDRequest(TOKEN, DB_NAME, REL_NAME,
    JSON.stringify({ empId: id }));

  $.ajax({
    url: BASE_URL + req.url,
    type: req.type,
    contentType: "application/json",
    data: req.requestData,
    success: function (res) {
      const result = JSON.parse(res);
      if (result.status === 200) {
        curRecNo = result.data.rec_no;
        fillForm(result.data.record);
        setFormState("found");
      } else {
        setFormState("new");
      }
    },
    error: function () {
      setFormState("new");
    }
  });
});

/* ── Save (INSERT) ── */
$("#btnSave").on("click", function () {
  const d = getFormData();
  if (!d.empName || !d.empEmail || !d.empMobile || !d.empSalary) {
    alert("Please fill all fields.");
    return;
  }

  const req = createPUTRequest(TOKEN, JSON.stringify(d), DB_NAME, REL_NAME);

  $.ajax({
    url: BASE_URL + req.url,
    type: req.type,
    contentType: "application/json",
    data: req.requestData,
    success: function () {
      alert("Employee saved successfully!");
      resetForm();
    },
    error: function () { alert("Save failed."); }
  });
});

/* ── Update ── */
$("#btnUpdate").on("click", function () {
  const d = getFormData();
  if (!d.empName || !d.empEmail || !d.empMobile || !d.empSalary) {
    alert("Please fill all fields.");
    return;
  }

  const req = createUPDATERecordRequest(TOKEN, JSON.stringify(d), DB_NAME, REL_NAME, curRecNo);

  $.ajax({
    url: BASE_URL + req.url,
    type: req.type,
    contentType: "application/json",
    data: req.requestData,
    success: function () {
      alert("Employee updated successfully!");
      resetForm();
    },
    error: function () { alert("Update failed."); }
  });
});

/* ── Delete ── */
$("#btnDelete").on("click", function () {
  if (!confirm("Delete this employee?")) return;

  const req = createREMOVERecordRequest(TOKEN, DB_NAME, REL_NAME, curRecNo);

  $.ajax({
    url: BASE_URL + req.url,
    type: req.type,
    contentType: "application/json",
    data: req.requestData,
    success: function () {
      alert("Employee deleted successfully!");
      resetForm();
    },
    error: function () { alert("Delete failed."); }
  });
});

/* ── Reset ── */
$("#btnReset").on("click", resetForm);
