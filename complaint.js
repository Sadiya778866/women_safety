const API = "http://127.0.0.1:5000";

document.getElementById("complaintForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const user_id = localStorage.getItem("user_id") || null;

  const data = {
    user_id: user_id,

    complainant: {
      name: c_name.value,
      address: c_address.value,
      state: c_state.value,
      district: c_district.value,
      pincode: c_pincode.value,
      email: c_email.value,
      mobile: c_mobile.value,
      gender: c_gender.value
    },

    victim: {
      name: v_name.value,
      address: v_address.value,
      pincode: v_pincode.value,
      mobile: v_mobile.value,
      email: v_email.value,
      gender: v_gender.value,
      dob: v_dob.value,
      religion: v_religion.value,
      caste: v_caste.value
    },

    respondent: {
      name: r_name.value,
      address: r_address.value,
      state: r_state.value,
      district: r_district.value,
      gender: r_gender.value
    },

    // 🔴 FIXED: send as "details"
    details: {
      date_of_incident: incident_date.value,
      pending_court: document.querySelector('input[name="pending_court"]:checked')?.value || "No",
      pending_state: document.querySelector('input[name="pending_state"]:checked')?.value || "No",
      complaint_details: details.value
    }
  };

  try {
    const res = await fetch(API + "/complaint", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });

    const result = await res.json();

    // 🔴 FIXED: 201 instead of 200
    if (res.status === 201) {
      alert("Complaint submitted successfully!");
      complaintForm.reset();
    } else {
      alert(result.message || "Submission failed");
    }
  } catch (error) {
    console.error(error);
    alert("Server error. Please try again.");
  }
});
