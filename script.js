const menuButton = document.querySelector(".menu-button");
const navigation = document.querySelector(".main-nav");

menuButton?.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

navigation?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("current-year").textContent = new Date().getFullYear();

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((element) => {
  revealObserver.observe(element);
});

const plans = [
  {
    id: "P-0CA98665CU110011JNJGZGYI",
    container: "#paypal-button-container-P-0CA98665CU110011JNJGZGYI"
  },
  {
    id: "P-48J319856H083414NNJGZLDQ",
    container: "#paypal-button-container-P-48J319856H083414NNJGZLDQ"
  },
  {
    id: "P-9NX53474KT975882KNJGZMLA",
    container: "#paypal-button-container-P-9NX53474KT975882KNJGZMLA"
  },
  {
    id: "P-4X323722WW1597805NJGZNSA",
    container: "#paypal-button-container-P-4X323722WW1597805NJGZNSA"
  },
  {
    id: "P-5UH61339VG7332704NJGZOQY",
    container: "#paypal-button-container-P-5UH61339VG7332704NJGZOQY"
  }
];

function showSuccessMessage() {
  const message = document.getElementById("donation-success");
  message.hidden = false;
  message.scrollIntoView({ behavior: "smooth", block: "center" });
}

function renderPayPalButtons() {
  if (typeof paypal === "undefined") {
    console.error("PayPal SDK failed to load.");
    return;
  }

  plans.forEach((plan) => {
    paypal
      .Buttons({
        style: {
          shape: "rect",
          color: "gold",
          layout: "vertical",
          label: "subscribe"
        },

        createSubscription(data, actions) {
          return actions.subscription.create({
            plan_id: plan.id
          });
        },

        onApprove(data) {
          console.info("PayPal subscription approved:", data.subscriptionID);
          showSuccessMessage();
        },

        onError(error) {
          console.error("PayPal subscription error:", error);
          window.alert(
            "PayPal could not complete the subscription. Please try again or contact the organization for assistance."
          );
        }
      })
      .render(plan.container);
  });
}

renderPayPalButtons();
