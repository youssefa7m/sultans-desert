
/* =========================================
   SULTANS DESERT
   BOOKING + REVIEWS + PHOTO GALLERY
   WITH PHOTO REMOVE BUTTON
========================================= */

const WHATSAPP_NUMBER = "212640140173";
const BOOKING_EMAIL = "sultansdesert@gmail.com";

/* =========================================
   BOOKING SYSTEM
========================================= */

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("booking-form");
  if (!form) return;

  const value = (id) =>
    document.getElementById(id)?.value?.trim() || "";

  function tourMode() {
    return /^Private /i.test(value("activity")) ? "Private" : "Standard";
  }

  function setCurrentOption(option = "") {
    const stored = document.getElementById("selected-card-option");
    if (stored) stored.value = option;
    const duration = document.getElementById("duration");
    if (duration) duration.selectedIndex = 0;
  }

  document.getElementById("activity")?.addEventListener("change", () => {
    setCurrentOption();
    window.SDBooking?.updateTransport(true);
  });

  function bookingDetails() {
    const name = value("customer-name");
    const phone = value("customer-phone");
    const activity = value("activity");
    const date = value("date");
    const people = value("people");
    const duration = value("duration");
    const notes = value("notes");

    if (!name || !phone || !activity || !date || !people) {
      alert(
        "Please complete your name, phone, activity, date and number of people."
      );
      return null;
    }

    const request = window.SDBooking.snapshot();
    if (!window.SDBooking.valid(request)) {
      alert("Please enter valid booking details.");
      return null;
    }
    return [
      "Hello Sultans Desert! I'd like to request a booking.",
      "",
      "Booking reference: " + request.reference,
      "Full name: " + name,
      "Phone / WhatsApp: " + phone,
      "Activity: " + activity.replace(/^Quad 1 hour(?= \+)/, "Quad 40–45 min"),
      "Tour type: " + tourMode(),
      "Preferred date: " + date,
      ...(request.scheduleWindow ? ["Departure / pickup window (Morocco local time): " + request.scheduleWindow + " (exact time to be confirmed)"] : []),
      "Number of people: " + people,
      "Duration / option: " + (request.option || "Not specified"),
      "Transport: " + request.transportLabel,
      "Estimated amount: " + request.amount,
      ...(request.safetyConsent ? [window.SDSafety.record(request.safetyConsent)] : []),
      ...(window.SDBooking.privateQuadOffer(activity) ? ["10% off private quad activity through 29 January 2027; transport excluded from discount. Subject to confirmation."] : []),
      "Pickup area / requests: " + (notes || "Not specified"),
      ...(window.SDCampaign?.label ? [window.SDCampaign.label] : []),
      "",
      "Please confirm availability, pickup details and final price.",
      "Payment method: Cash on arrival (MAD or EUR). EUR equivalent can be confirmed before the activity."
    ].join("\n");
  }

  function fillBooking(activity, option, explicitMode) {
    const activityField = document.getElementById("activity");

    if (activityField && Array.from(activityField.options).some((item) => item.value === activity)) {
      activityField.value = activity;
    }

    setCurrentOption(option);
    window.SDBooking?.updateTransport(true);
  }

  const bookingParams = new URLSearchParams(window.location.search);
  const preselected = bookingParams.get("experience");
  if (preselected) {
    fillBooking(preselected, "", bookingParams.get("tour"));
    if(["Private Quad Ride — 1 Hour","Private Quad Ride — 2 Hours"].includes(preselected)&&bookingParams.get("pickup")==="paid"){
      const pickup=document.getElementById("booking-transport");
      if(pickup&&Array.from(pickup.options).some(o=>o.value==="paid")){pickup.value="paid";window.SDBooking?.refresh();}
    }
  }

  document.querySelectorAll(".book").forEach((button) => {
    button.addEventListener("click", () => {
      fillBooking(button.dataset.package || "", "", button.dataset.tourMode || "");

      document.getElementById("booking")
        ?.scrollIntoView({ behavior: "smooth" });
    });
  });

  function sendEmail(message) {
    const subject = "Sultans Desert Booking Request";

    const url =
      "mailto:" + BOOKING_EMAIL +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(message);

    window.location.href = url;
  }

  function sendWhatsApp(message) {
    const number = WHATSAPP_NUMBER.replace(/\D/g, "");

    if (!number) {
      alert("WhatsApp number is missing.");
      return;
    }

    const url =
      "https://wa.me/" + number +
      "?text=" + encodeURIComponent(message);

    window.SDAds?.whatsapp();
    window.open(url, "_blank", "noopener,noreferrer");
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const message = bookingDetails();

    if (message) sendWhatsApp(message);
  });

  document.getElementById("send-email")
    ?.addEventListener("click", () => {
      const message = bookingDetails();
      if (message) sendEmail(message);
    });

  document.getElementById("send-whatsapp")
    ?.addEventListener("click", () => {
      const message = bookingDetails();
      if (message) sendWhatsApp(message);
    });

  const footerWhatsApp =
    document.getElementById("footer-whatsapp");

  if (footerWhatsApp) {
    footerWhatsApp.addEventListener("click", (event) => {
      event.preventDefault();

      const number = WHATSAPP_NUMBER.replace(/\D/g, "");

      if (!number) return;

      const campaign = window.SDCampaign?.label;
      window.SDAds?.whatsapp();
      window.open(
        "https://wa.me/" + number + (campaign ? "?text=" + encodeURIComponent("Bonjour Sultans Desert !\n" + campaign) : ""),
        "_blank",
        "noopener,noreferrer"
      );
    });
  }
});

/* =========================================
   SUPABASE CONNECTION
========================================= */

const SUPABASE_URL =
  "https://rnytitvqrtliwtsnkaqs.supabase.co";

const SUPABASE_PUBLISHABLE_KEY =
  "sb_publishable_MUi5AvqpG0iDh4yK_BkvDQ_-2bDez19";

const PHOTO_FUNCTION_URL =
  SUPABASE_URL + "/functions/v1/review-photo";

/* =========================================
   APPROVED CUSTOMER REVIEWS
========================================= */

async function getApprovedReviews() {
  const endpoint =
    SUPABASE_URL + "/rest/v1/reviews" +
    "?select=id,customer_name,rating,comment,created_at,activity_id" +
    "&approved=eq.true" +
    "&order=created_at.desc";

  try {
    const response = await fetch(endpoint, {
      headers: {
        apikey: SUPABASE_PUBLISHABLE_KEY
      }
    });

    if (!response.ok) {
      throw new Error("Could not load reviews");
    }

    return await response.json();

  } catch (error) {
    console.error("Reviews error:", error);
    return [];
  }
}

/* =========================================
   DESIGN
========================================= */

document.addEventListener("DOMContentLoaded", () => {
  const style = document.createElement("style");

  style.textContent = `
    .guest-gallery-section {
      max-width: 1150px;
      margin: 55px auto 0;
      text-align: center;
    }

    .guest-gallery-section h2 {
      font-size: clamp(25px, 4vw, 36px);
      margin-bottom: 10px;
      color: #282923;
    }

    .guest-gallery-description {
      color: #777;
      margin-bottom: 28px;
    }

    .guest-gallery-grid {
      display: grid;
      grid-template-columns:
        repeat(auto-fit, minmax(220px, 1fr));
      gap: 20px;
      margin-top: 25px;
    }

    .guest-gallery-card {
      background: white;
      border-radius: 15px;
      overflow: hidden;
      text-align: left;
      box-shadow: 0 5px 25px rgba(0,0,0,0.07);
    }

    .guest-gallery-card img {
      width: 100%;
      height: 230px;
      object-fit: cover;
      display: block;
      cursor: zoom-in;
    }

    .guest-gallery-card-content {
      padding: 15px;
    }

    .guest-gallery-card h3 {
      margin: 5px 0;
      font-size: 16px;
    }

    .guest-gallery-stars {
      color: #e6a529;
      letter-spacing: 2px;
      font-size: 19px;
    }

    .guest-gallery-card small {
      color: #777;
    }

    .review-photo-field {
      margin: 22px 0;
    }

    .review-photo-field label {
      display: block;
      margin-bottom: 10px;
      font-weight: 600;
    }

    .review-photo-field input[type="file"] {
      width: 100%;
      box-sizing: border-box;
      padding: 14px;
      border: 2px dashed #c7a77b;
      border-radius: 10px;
      background: #faf8f3;
      cursor: pointer;
    }

    .review-photo-help {
      color: #777;
      font-size: 13px;
      line-height: 1.6;
      margin-top: 9px;
    }

    .review-photo-count {
      color: #555;
      font-size: 13px;
      font-weight: 600;
      margin-top: 10px;
    }

    #review-photo-preview {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 12px;
      margin-top: 15px;
    }

    .review-photo-tile {
      position: relative;
      overflow: hidden;
      border-radius: 11px;
      background: #eee;
      border: 1px solid #e5e5e5;
    }

    .review-photo-tile img {
      width: 100%;
      height: 115px;
      object-fit: cover;
      display: block;
    }

    .review-photo-remove {
      position: absolute;
      top: 6px;
      right: 6px;
      width: 31px;
      height: 31px;
      border: none;
      border-radius: 50%;
      background: #cc3030;
      color: white;
      font-size: 24px;
      font-weight: bold;
      line-height: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      z-index: 2;
      box-shadow: 0 2px 8px rgba(0,0,0,.25);
    }

    .review-photo-remove:hover {
      background: #941c1c;
      transform: scale(1.06);
    }

    .review-photo-remove:focus-visible {
      outline: 3px solid #111;
      outline-offset: 2px;
    }

    .review-photo-tile-name {
      display: block;
      padding: 6px;
      color: #555;
      font-size: 11px;
      text-align: center;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    @media (max-width: 600px) {
      .guest-gallery-grid {
        grid-template-columns: 1fr 1fr;
        gap: 12px;
      }

      .guest-gallery-card img {
        height: 160px;
      }

      .guest-gallery-card-content {
        padding: 10px;
      }

      .review-photo-tile img {
        height: 95px;
      }

      .review-photo-remove {
        width: 28px;
        height: 28px;
        font-size: 21px;
      }
    }
  `;

  document.head.appendChild(style);
});

/* =========================================
   APPROVED PHOTO GALLERY
========================================= */

async function loadGuestPhotoGallery() {
  const gallery =
    document.getElementById("guest-gallery-grid");

  if (!gallery) return;

  const section = document.getElementById("guest-gallery");
  if (section) section.hidden = true;
  gallery.textContent = "Loading guest photos...";

  try {
    const response = await fetch(PHOTO_FUNCTION_URL, {
      method: "GET",
      headers: {
        apikey: SUPABASE_PUBLISHABLE_KEY
      }
    });

    if (!response.ok) {
      throw new Error("Unable to load gallery");
    }

    const result = await response.json();
    const photos = Array.isArray(result.photos)
      ? result.photos.filter(photo => photo && photo.image_url)
      : [];

    gallery.replaceChildren();

    if (!photos.length) {
      gallery.textContent =
        "Approved guest photos will appear here soon.";
      return;
    }

    if (section) section.hidden = false;
    photos.forEach((photo) => {
      if (!photo.image_url) return;

      const card = document.createElement("article");
      card.className = "guest-gallery-card";

      const img = document.createElement("img");
      img.src = photo.image_url;
      img.alt = "Agafay Desert guest experience";
      img.loading = "lazy";
      img.referrerPolicy = "no-referrer";

      img.addEventListener("click", () => {
        window.open(
          photo.image_url,
          "_blank",
          "noopener,noreferrer"
        );
      });

      const content = document.createElement("div");
      content.className = "guest-gallery-card-content";

      const stars = document.createElement("div");
      stars.className = "guest-gallery-stars";

      const rating = Math.max(
        1,
        Math.min(5, Number(photo.rating) || 1)
      );

      stars.textContent =
        "★".repeat(rating) +
        "☆".repeat(5 - rating);

      const name = document.createElement("h3");
      name.textContent =
        photo.customer_name || "Sultans Desert Guest";

      const activity = document.createElement("small");
      activity.textContent = photo.activity_name || "";

      content.append(stars, name, activity);
      card.append(img, content);
      gallery.appendChild(card);
    });

  } catch (error) {
    console.error("Gallery error:", error);

    gallery.textContent =
      "Guest photos are temporarily unavailable.";
  }
}

/* =========================================
   ADD GALLERY AUTOMATICALLY
========================================= */

document.addEventListener("DOMContentLoaded", () => {
  const reviewsSection =
    document.getElementById("reviews");

  if (!reviewsSection) return;

  if (!document.getElementById("guest-gallery")) {
    const section = document.createElement("section");
    section.id = "guest-gallery";
    section.hidden = true;
    section.className = "guest-gallery-section";

    const heading = document.createElement("h2");
    heading.textContent = "Guest Photo Gallery";

    const description = document.createElement("p");
    description.className = "guest-gallery-description";
    description.textContent =
      "Real moments shared by our guests in Agafay Desert.";

    const grid = document.createElement("div");
    grid.id = "guest-gallery-grid";
    grid.className = "guest-gallery-grid";

    section.append(heading, description, grid);

    const formBox =
      reviewsSection.querySelector(".review-form-box");

    if (formBox) {
      reviewsSection.insertBefore(section, formBox);
    } else {
      reviewsSection.appendChild(section);
    }
  }

  loadGuestPhotoGallery();
});

/* =========================================
   CUSTOMER PHOTO UPLOAD FIELD
========================================= */

document.addEventListener("DOMContentLoaded", () => {
  const reviewForm =
    document.getElementById("customer-review-form");

  if (!reviewForm) return;

  const submitButton =
    document.getElementById("review-submit");

  if (!submitButton) return;

  const photoContainer = document.createElement("div");
  photoContainer.className = "review-photo-field";

  const label = document.createElement("label");
  label.htmlFor = "review-photos";
  label.textContent = "Add Your Photos (Optional)";

  const photoInput = document.createElement("input");
  photoInput.type = "file";
  photoInput.id = "review-photos";
  photoInput.name = "review-photos";
  photoInput.accept = "image/jpeg,image/png,image/webp";
  photoInput.multiple = true;

  const help = document.createElement("p");
  help.className = "review-photo-help";
  help.textContent =
    "Choose up to 3 photos, maximum 5 MB each. " +
    "You can remove any photo using the red X " +
    "before submitting your review. " +
    "Photos are published only after approval.";

  const countMessage = document.createElement("p");
  countMessage.className = "review-photo-count";
  countMessage.setAttribute("aria-live", "polite");

  const preview = document.createElement("div");
  preview.id = "review-photo-preview";

  photoContainer.append(
    label,
    photoInput,
    help,
    countMessage,
    preview
  );

  reviewForm.insertBefore(photoContainer, submitButton);

  /* =========================================
     SELECTED PHOTOS STATE
  ========================================= */

  let selectedPhotos = [];
  let previewUrls = [];

  function clearPreviewUrls() {
    previewUrls.forEach((url) => {
      URL.revokeObjectURL(url);
    });

    previewUrls = [];
  }

  function renderPhotoPreview() {
    clearPreviewUrls();
    preview.replaceChildren();

    const numberOfPhotos = selectedPhotos.length;

    countMessage.textContent =
      numberOfPhotos +
      " of 3 photos selected";

    selectedPhotos.forEach((file, index) => {
      const tile = document.createElement("div");
      tile.className = "review-photo-tile";

      const image = document.createElement("img");
      const objectUrl = URL.createObjectURL(file);

      previewUrls.push(objectUrl);

      image.src = objectUrl;
      image.alt = "Selected photo " + (index + 1);

      const removeButton =
        document.createElement("button");

      removeButton.type = "button";
      removeButton.className = "review-photo-remove";
      removeButton.textContent = "×";

      removeButton.setAttribute(
        "aria-label",
        "Remove photo " + (index + 1)
      );

      removeButton.title = "Remove this photo";

      /* REMOVE ONLY THIS PHOTO */

      removeButton.addEventListener("click", () => {
        selectedPhotos.splice(index, 1);

        renderPhotoPreview();
      });

      const fileName = document.createElement("span");
      fileName.className = "review-photo-tile-name";
      fileName.textContent = file.name;

      tile.append(image, removeButton, fileName);
      preview.appendChild(tile);
    });
  }

  renderPhotoPreview();

  /* =========================================
     SELECT NEW PHOTOS
  ========================================= */

  photoInput.addEventListener("change", () => {
    const newFiles = Array.from(photoInput.files || []);

    // Reset the picker, but keep our selectedPhotos.
    // This lets the customer add or remove photos.
    photoInput.value = "";

    if (!newFiles.length) return;

    if (selectedPhotos.length + newFiles.length > 3) {
      alert("You can select a maximum of 3 photos.");
      return;
    }

    for (const file of newFiles) {
      if (
        !["image/jpeg", "image/png", "image/webp"]
          .includes(file.type)
      ) {
        alert("Please select JPEG, PNG or WebP photos.");
        return;
      }

      if (
        file.size < 100 ||
        file.size > 5 * 1024 * 1024
      ) {
        alert(
          "Each photo must be smaller than 5 MB."
        );
        return;
      }
    }

    newFiles.forEach((file) => {
      selectedPhotos.push(file);
    });

    renderPhotoPreview();
  });

  /* =========================================
     SEND REVIEW WITH PHOTOS
  ========================================= */

  reviewForm.addEventListener(
    "submit",
    async (event) => {
      const files = Array.from(selectedPhotos);

      // If no photos are selected,
      // index.html handles the normal review.
      if (files.length === 0) return;

      event.preventDefault();
      event.stopImmediatePropagation();

      const status =
        document.getElementById("review-status");

      const button =
        document.getElementById("review-submit");

      if (!status || !button) return;

      const enteredToken =
        document.getElementById("review-token")
          .value.trim();

      const token = /^SDMMT-/i.test(enteredToken)
        ? enteredToken.toUpperCase()
        : enteredToken;

      const name =
        document.getElementById("review-name")
          .value.trim();

      const rating = Number(
        document.getElementById("review-rating").value
      );

      const comment =
        document.getElementById("review-comment")
          .value.trim();

      const validToken =
        /^(?:SDMMT-[A-F0-9]{16}|[a-f0-9]{64})$/.test(token);

      if (
        !validToken ||
        name.length < 2 ||
        name.length > 80 ||
        !Number.isInteger(rating) ||
        rating < 1 ||
        rating > 5 ||
        comment.length < 1 ||
        comment.length > 2000 ||
        files.length > 3
      ) {
        status.textContent =
          "Please check your review information.";
        return;
      }

      for (const file of files) {
        if (
          !["image/jpeg", "image/png", "image/webp"]
            .includes(file.type) ||
          file.size > 5 * 1024 * 1024 ||
          file.size < 100
        ) {
          status.textContent =
            "Photos must be JPEG, PNG or WebP and under 5 MB.";
          return;
        }
      }

      button.disabled = true;

      let reviewSaved = false;
      let uploadedPhotos = 0;

      try {
        status.textContent =
          "Submitting your review...";

        /* STEP 1: SAVE THE REVIEW */

        const response = await fetch(
          SUPABASE_URL + "/rest/v1/rpc/submit_review",
          {
            method: "POST",
            headers: {
              apikey: SUPABASE_PUBLISHABLE_KEY,
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              p_token: token,
              p_customer_name: name,
              p_rating: rating,
              p_comment: comment
            })
          }
        );

        if (!response.ok) {
          throw new Error("Review could not be saved");
        }

        const rawResult = await response.text();

        let reviewId;

        try {
          reviewId = JSON.parse(rawResult);
        } catch (_) {
          reviewId = rawResult.trim();
        }

        if (typeof reviewId !== "string") {
          throw new Error("Missing review ID");
        }

        reviewSaved = true;

        /* STEP 2: UPLOAD PHOTOS */

        for (let i = 0; i < files.length; i++) {
          status.textContent =
            "Uploading photo " +
            (i + 1) +
            " of " +
            files.length +
            "...";

          const data = new FormData();

          data.append("token", token);
          data.append("review_id", reviewId);
          data.append("photo", files[i]);

          const uploadResponse = await fetch(
            PHOTO_FUNCTION_URL,
            {
              method: "POST",
              headers: {
                apikey: SUPABASE_PUBLISHABLE_KEY
              },
              body: data
            }
          );

          if (!uploadResponse.ok) {
            throw new Error(
              "Photo " + (i + 1) + " upload failed"
            );
          }

          uploadedPhotos++;
        }

        /* STEP 3: SUCCESS */

        reviewForm.reset();

        selectedPhotos = [];
        renderPhotoPreview();

        status.textContent =
          "Thank you! Your review and " +
          uploadedPhotos +
          " photo(s) were submitted successfully. " +
          "They are waiting for approval.";

      } catch (error) {
        console.error("Review/photo upload error:", error);

        if (reviewSaved) {
          status.textContent =
            "Your review was saved, but only " +
            uploadedPhotos +
            " of " +
            files.length +
            " photos uploaded. " +
            "Please contact Sultans Desert for help. " +
            "Do not submit the review again.";
        } else {
          status.textContent =
            "Unable to submit your review. " +
            "Please check your invitation code and try again.";
        }

      } finally {
        button.disabled = false;
      }
    },
    true
  );
});

/* =========================================
   BOOKING RECORD + PRIVATE REVIEW LINKS
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  // Automatically fill the guest's review
  // code when opening their private link.

  const urlParams =
    new URLSearchParams(window.location.search);

  const linkCode = urlParams.get("review");

  if (linkCode) {
    const code = /^SDMMT-/i.test(linkCode)
      ? linkCode.toUpperCase()
      : linkCode;

    const validCode =
      /^(?:SDMMT-[A-F0-9]{16}|[a-f0-9]{64})$/.test(code);

    if (validCode) {
      const reviewTokenField =
        document.getElementById("review-token");

      if (reviewTokenField) {
        reviewTokenField.value = code;

        // Remove the code from the address bar.
        urlParams.delete("review");

        const remainingQuery = urlParams.toString();

        window.history.replaceState(
          window.history.state,
          "",
          window.location.pathname +
          (remainingQuery ? "?" + remainingQuery : "") +
          (window.location.hash || "#reviews")
        );
      }
    }
  }

  const bookingForm =
    document.getElementById("booking-form");

  if (!bookingForm) return;

  /* =========================================
     CUSTOMER REVIEW CONSENT
  ========================================= */

  const consentWrapper =
    document.createElement("div");

  consentWrapper.className =
    "review-followup-consent";

  consentWrapper.style.margin = "18px 0";
  consentWrapper.style.fontSize = "14px";
  consentWrapper.style.lineHeight = "1.6";

  const consentLabel =
    document.createElement("label");

  consentLabel.style.display = "flex";
  consentLabel.style.alignItems = "flex-start";
  consentLabel.style.gap = "10px";

  const consentCheckbox =
    document.createElement("input");

  consentCheckbox.id = "review-followup-consent";
  consentCheckbox.type = "checkbox";
  consentCheckbox.style.width = "18px";
  consentCheckbox.style.height = "18px";
  consentCheckbox.style.marginTop = "3px";
  consentCheckbox.style.flexShrink = "0";

  const consentText =
    document.createElement("span");

  consentText.textContent =
    "I agree to receive one optional WhatsApp message " +
    "asking for a review after my experience.";

  consentLabel.append(
    consentCheckbox,
    consentText
  );

  consentWrapper.appendChild(consentLabel);

  const firstBookingButton =
    bookingForm.querySelector('button[type="submit"]');

  if (firstBookingButton) {
    bookingForm.insertBefore(
      consentWrapper,
      firstBookingButton
    );
  } else {
    bookingForm.appendChild(consentWrapper);
  }

  /* =========================================
     RECORD BOOKING IN SUPABASE
  ========================================= */


  function recordBookingRequest() {
    const value = (id) =>
      document.getElementById(id)?.value?.trim() || "";

    const name = value("customer-name");
    const phone = value("customer-phone");
    const activity = value("activity");
    const requestedDate = value("date");
    const partySize = Number(value("people"));
    const privateRequested = /^Private /i.test(activity);
    const currentOption = [value("selected-card-option"), value("duration") !== "Tell me available options" ? value("duration") : ""].filter(Boolean).join("; ");
    const notes = ["Tour type: " + (privateRequested ? "Private" : "Standard"), currentOption ? "Selected option: " + currentOption : "", value("notes")].filter(Boolean).join("\n");

    if (
      name.length < 2 ||
      phone.replace(/\D/g, "").length < 8 ||
      !activity ||
      !/^\d{4}-\d{2}-\d{2}$/.test(requestedDate) ||
      !Number.isInteger(partySize) ||
      partySize < 1 ||
      partySize > 30
    ) {
      return;
    }

    const request = window.SDBooking.snapshot();
    if (!window.SDBooking.valid(request)) return;

    const payload = {
      request_id: request.id,
      customer_name: name,
      whatsapp_number: phone,
      activity_name: activity,
      requested_date: requestedDate,
      party_size: partySize,
      pickup_notes: [notes, window.SDCampaign?.label, request.option ? "Vehicle/option: " + request.option : "", request.scheduleWindow ? "Departure / pickup window (Morocco local time): " + request.scheduleWindow + " (exact time to be confirmed)" : "", "Booking reference: " + request.reference, "Transport: " + request.transportLabel, "Estimated amount: " + request.amount, window.SDSafety.record(request.safetyConsent), window.SDBooking.privateQuadOffer(activity) ? "Offer: PRIVATE-QUAD-JAN29 (subject to confirmation)" : ""].filter(Boolean).join("\n"),
      review_opt_in: consentCheckbox.checked
    };

    // Save the booking without interrupting
    // the existing WhatsApp or Email buttons.

    fetch(
      SUPABASE_URL + "/functions/v1/booking-request",
      {
        method: "POST",
        keepalive: true,
        headers: {
          apikey: SUPABASE_PUBLISHABLE_KEY,
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      }
    )
    .then((response) => {
      if (!response.ok) {
        console.warn(
          "Booking request was not saved."
        );
      } else if (response.status === 201) {
        // The server confirms a newly saved request, not a click or redirect.
        response.json().then(result => {
          if (result?.recorded === true) window.SDAds?.booking(request.id);
        }).catch(() => {});
      }
    })
    .catch((error) => {
      console.warn(
        "Booking recording failed:",
        error
      );
    });
  }

  bookingForm.addEventListener(
    "submit",
    recordBookingRequest,
    true
  );

  document.getElementById("send-whatsapp")
    ?.addEventListener(
      "click",
      recordBookingRequest,
      true
    );

  document.getElementById("send-email")
    ?.addEventListener(
      "click",
      recordBookingRequest,
      true
    );
});
