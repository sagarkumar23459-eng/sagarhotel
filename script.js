/* =========================================
   HOTEL SAGAR PALACE
   COMPLETE JAVASCRIPT
========================================= */


/* =========================================
   MOBILE NAVIGATION
========================================= */

/* =========================================
   MOBILE NAVIGATION
========================================= */
/* =========================
   MOBILE MENU
========================= */

const menuBtn = document.querySelector(".menu-btn");
const navbar = document.querySelector(".navbar");

menuBtn.addEventListener("click", () => {
  menuBtn.classList.toggle("active");
  navbar.classList.toggle("active");
});


/* =========================
   CLOSE MENU AFTER CLICK
========================= */

const navLinks = document.querySelectorAll(".navbar a");

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    menuBtn.classList.remove("active");
    navbar.classList.remove("active");
  });
});

/* =========================================
   CLOSE MOBILE MENU ON LINK CLICK
========================================= */



/* =========================================
   ACTIVE NAVIGATION LINK
========================================= */

const sections =
  document.querySelectorAll("section[id]");


function updateActiveNav() {

  let currentSection = "";


  sections.forEach((section) => {

    const sectionTop =
      section.offsetTop - 150;

    const sectionHeight =
      section.offsetHeight;


    if (
      window.scrollY >= sectionTop &&
      window.scrollY <
        sectionTop + sectionHeight
    ) {

      currentSection =
        section.getAttribute("id");

    }

  });


  navLinks.forEach((link) => {

    link.classList.remove("active");


    const href =
      link.getAttribute("href");


    if (href === `#${currentSection}`) {

      link.classList.add("active");

    }

  });

}


window.addEventListener(
  "scroll",
  updateActiveNav
);


/* =========================================
   DATE SETUP
========================================= */

const checkIn =
  document.getElementById("checkIn");

const checkOut =
  document.getElementById("checkOut");


const today =
  new Date().toISOString().split("T")[0];


if (checkIn) {

  checkIn.setAttribute(
    "min",
    today
  );

}


if (checkOut) {

  checkOut.setAttribute(
    "min",
    today
  );

}


/* =========================================
   UPDATE CHECKOUT DATE
========================================= */

if (checkIn && checkOut) {

  checkIn.addEventListener(
    "change",
    () => {

      checkOut.setAttribute(
        "min",
        checkIn.value
      );


      if (
        checkOut.value &&
        checkOut.value <= checkIn.value
      ) {

        checkOut.value = "";

      }

    }
  );

}


/* =========================================
   HOTEL WHATSAPP NUMBER
========================================= */

/*
  Replace this with
  actual hotel WhatsApp number
*/

const HOTEL_WHATSAPP =
  "919999999999";


/* =========================================
   SELECTED ROOM DATA
========================================= */

let selectedRoomName = "";

let selectedRoomPrice = "";


/* =========================================
   SELECT ROOM
========================================= */

function selectRoom(
  roomName,
  roomPrice
) {

  selectedRoomName =
    roomName;

  selectedRoomPrice =
    roomPrice;


  const roomElement =
    document.getElementById(
      "selectedRoom"
    );

  const priceElement =
    document.getElementById(
      "selectedPrice"
    );


  if (roomElement) {

    roomElement.textContent =
      roomName;

  }


  if (priceElement) {

    priceElement.textContent =
      `${roomPrice} / night`;

  }


  /* Highlight selected room */

  document
    .querySelectorAll(".room-card")
    .forEach((card) => {

      card.classList.remove(
        "room-selected"
      );

    });


  /* Find matching room card */

  const roomCards =
    document.querySelectorAll(
      ".room-card"
    );


  roomCards.forEach((card) => {

    const title =
      card.querySelector("h3");


    if (
      title &&
      title.textContent.trim() ===
        roomName
    ) {

      card.classList.add(
        "room-selected"
      );

    }

  });


  /* Scroll to booking form */

  setTimeout(() => {

    const bookingSection =
      document.getElementById(
        "booking"
      );


    if (bookingSection) {

      bookingSection.scrollIntoView({

        behavior: "smooth",

        block: "start"

      });

    }

  }, 150);

}


/* =========================================
   BOOKING FORM
========================================= */

const bookingForm =
  document.getElementById(
    "bookingForm"
  );


if (bookingForm) {

  bookingForm.addEventListener(
    "submit",
    (event) => {

      event.preventDefault();


      const name =
        document
          .getElementById(
            "guestName"
          )
          .value
          .trim();


      const phone =
        document
          .getElementById(
            "guestPhone"
          )
          .value
          .trim();


      const checkInValue =
        document
          .getElementById(
            "checkIn"
          )
          .value;


      const checkOutValue =
        document
          .getElementById(
            "checkOut"
          )
          .value;


      const guests =
        document
          .getElementById(
            "guests"
          )
          .value;


      const rooms =
        document
          .getElementById(
            "roomCount"
          )
          .value;


      const message =
        document
          .getElementById(
            "message"
          )
          .value
          .trim();


      /* =========================
         VALIDATION
      ========================= */


      if (!selectedRoomName) {

        alert(
          "Please select a room first."
        );

        document
          .getElementById("rooms")
          ?.scrollIntoView({

            behavior: "smooth"

          });

        return;

      }


      if (!name) {

        alert(
          "Please enter your name."
        );

        return;

      }


      if (!phone) {

        alert(
          "Please enter your phone number."
        );

        return;

      }


      if (
        phone.replace(/\D/g, "").length < 10
      ) {

        alert(
          "Please enter a valid phone number."
        );

        return;

      }


      if (
        !checkInValue ||
        !checkOutValue
      ) {

        alert(
          "Please select check-in and check-out dates."
        );

        return;

      }


      if (
        new Date(checkOutValue) <=
        new Date(checkInValue)
      ) {

        alert(
          "Check-out date must be after check-in date."
        );

        return;

      }


      if (!guests) {

        alert(
          "Please select number of guests."
        );

        return;

      }


      /* =========================
         FORMAT DATE
      ========================= */


      const formattedCheckIn =
        new Date(
          checkInValue
        ).toLocaleDateString(
          "en-IN",
          {

            day: "numeric",

            month: "long",

            year: "numeric"

          }
        );


      const formattedCheckOut =
        new Date(
          checkOutValue
        ).toLocaleDateString(
          "en-IN",
          {

            day: "numeric",

            month: "long",

            year: "numeric"

          }
        );


      /* =========================
         WHATSAPP MESSAGE
      ========================= */


      const whatsappMessage =

`🏨 *NEW HOTEL BOOKING REQUEST*

Hello Hotel Sagar Palace,

I would like to book a room.

━━━━━━━━━━━━━━━━

🛏️ *ROOM DETAILS*

Room: *${selectedRoomName}*

Price: *${selectedRoomPrice} / night*

━━━━━━━━━━━━━━━━

👤 *GUEST DETAILS*

Name: ${name}

Phone: ${phone}

━━━━━━━━━━━━━━━━

📅 *STAY DETAILS*

Check-in: ${formattedCheckIn}

Check-out: ${formattedCheckOut}

Guests: ${guests}

Rooms Required: ${rooms}

━━━━━━━━━━━━━━━━

📝 *SPECIAL REQUEST*

${message || "No special request"}

━━━━━━━━━━━━━━━━

Please check room availability and confirm my booking.

Thank you!`;


      /* =========================
         OPEN WHATSAPP
      ========================= */


      const whatsappURL =

        `https://wa.me/${HOTEL_WHATSAPP}?text=${encodeURIComponent(
          whatsappMessage
        )}`;


      window.open(
        whatsappURL,
        "_blank"
      );

    }
  );

}


/* =========================================
   QUICK BOOKING BAR
========================================= */

/*
   IMPORTANT:

   Agar Hero ke niche tumhare
   Quick Booking Bar mein
   button hai, usko select
   karke Booking Form tak
   le jayenge.
*/


const quickBookingBtn =
  document.querySelector(
    ".quick-book-btn"
  );


if (quickBookingBtn) {

  quickBookingBtn.addEventListener(
    "click",
    () => {

      document
        .getElementById("booking")
        ?.scrollIntoView({

          behavior: "smooth"

        });

    }
  );

}


/* =========================================
   GALLERY CLICK EFFECT
========================================= */

const galleryItems =
  document.querySelectorAll(
    ".gallery-item"
  );


galleryItems.forEach((item) => {

  item.addEventListener(
    "click",
    () => {

      item.classList.toggle(
        "gallery-active"
      );

    }
  );

});


/* =========================================
   SCROLL REVEAL ANIMATION
========================================= */

const revealElements =
  document.querySelectorAll(

    ".about-content, " +

    ".about-image, " +

    ".room-card, " +

    ".facility-card, " +

    ".gallery-item, " +

    ".review-card, " +

    ".booking-intro, " +

    ".booking-form-wrapper, " +

    ".contact-content, " +

    ".contact-map, " +

    ".footer-column"

  );


revealElements.forEach(
  (element) => {

    element.classList.add(
      "reveal"
    );

  }
);


/* =========================
   OBSERVER
========================= */

const revealObserver =
  new IntersectionObserver(

    (entries) => {

      entries.forEach(
        (entry) => {

          if (
            entry.isIntersecting
          ) {

            entry.target.classList.add(
              "show"
            );

            revealObserver.unobserve(
              entry.target
            );

          }

        }
      );

    },

    {

      threshold: 0.12

    }

  );


revealElements.forEach(
  (element) => {

    revealObserver.observe(
      element
    );

  }
);