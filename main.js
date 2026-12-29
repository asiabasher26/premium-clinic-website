const bookingForm = document.getElementById("bookingForm");
const bookingMessage = document.getElementById("bookingMessage");
const bookingDate = document.getElementById("bookingDate");

// منع اختيار تاريخ سابق
if (bookingDate) {
    const today = new Date();
    const localDate = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];

    bookingDate.min = localDate;
}

// التعامل مع نموذج الحجز
if (bookingForm) {
    bookingForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("patientName").value.trim();
        const phone = document.getElementById("patientPhone").value.trim();
        const specialty = document.getElementById("specialty").value;
        const date = bookingDate.value;

        if (!name || !phone || !specialty || !date) {
            bookingMessage.textContent = "يرجى إدخال جميع البيانات.";
            return;
        }

        if (!/^[0-9+\s()-]{8,20}$/.test(phone)) {
            bookingMessage.textContent = "يرجى إدخال رقم هاتف صحيح.";
            return;
        }

        bookingMessage.textContent =
            "تم استلام بياناتك بنجاح! هذا نموذج تجريبي، والحجز لم يُرسل للعيادة بعد.";

        bookingMessage.style.color = "#159e96";

        bookingForm.reset();
        bookingDate.min = new Date().toISOString().split("T")[0];
    });
}

// تنقل سلس بين أقسام الموقع
document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (event) {
        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            event.preventDefault();
            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
});

// ظهور العناصر عند التمرير
const revealElements = document.querySelectorAll(
    ".service-card, .doctor-card, .about-text, .section-title"
);

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach(function (element) {
    element.classList.add("reveal");
    observer.observe(element);
});

console.log("Clinic Website Loaded Successfully");
