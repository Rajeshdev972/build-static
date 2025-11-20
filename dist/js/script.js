//navbar scrolling effect
// document.addEventListener("DOMContentLoaded", () => {
//   let prevScroll = window.scrollY;
//   const nav = document.querySelector(".tpnav");
//   window.addEventListener("scroll", () => {
//     const currentScroll = window.scrollY;
//     if (currentScroll > 50) {
//       if (currentScroll < prevScroll) {
//         nav.style.top = "0px";
//         nav.classList.add('fixed');
//       } else {
//         nav.style.top = "-80px";
//       }
//     } else {
//       nav.style.top = "0px";
//       nav.classList.remove('fixed');
//     }
//     prevScroll = currentScroll;
//   }, { passive: true });
// });

//navbar toggle open/close
document.addEventListener("DOMContentLoaded", () => {
  const toggler = document.querySelector('.navbar-toggler');
  const collapse = document.querySelector('#navbarNav');
  const closeBtn = collapse.querySelector('.close-btn');
  toggler.addEventListener('click', () => {
    if (window.innerWidth <= 991) {
      collapse.classList.toggle('active');
      document.body.classList.toggle('offcanvas-open');
      toggler.classList.toggle('collapsed');
    }
  });
  closeBtn.addEventListener('click', () => {
    collapse.classList.remove('active');
    toggler.classList.add('collapsed');
    document.body.classList.remove('offcanvas-open');
  });
  collapse.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 991) {
        collapse.classList.remove('active');
        document.body.classList.remove('offcanvas-open');
        toggler.classList.toggle('collapsed');
      }
    });
  });
  collapse.querySelectorAll('.nav-link.dropdown-toggle').forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 991) {
        collapse.classList.add('active');
        document.body.classList.add('offcanvas-open');
      }
    });
  });
});

//tab sections
document.addEventListener("DOMContentLoaded", () => {
  const section = document.querySelector(".tab-section");
  const tabs = section.querySelectorAll(".dlink");
  const tabPanes = section.querySelectorAll(".tab-pane");
  const tabContent = section.querySelector(".tab-content");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  let currentIndex = 0;
  function updateTab(index) {
    tabs.forEach((t, i) => t.classList.toggle("active", i === index));
    tabPanes.forEach((p, i) => p.classList.toggle("active", i === index));
    currentIndex = index;
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => {
      updateTab(index);
      if (window.innerWidth <= 767) {
        tab.insertAdjacentElement("afterend", tabPanes[index]);
      } else {
        if (tabPanes[index].parentNode !== tabContent) {
          tabContent.appendChild(tabPanes[index]);
        }
      }
    });
  });
  prevBtn.addEventListener("click", () => {
    const newIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    updateTab(newIndex);
  });
  nextBtn.addEventListener("click", () => {
    const newIndex = (currentIndex + 1) % tabs.length;
    updateTab(newIndex);
  });
  function MobTabs() {
    if (window.innerWidth <= 767) {
      tabs.forEach((tab, index) => {
        if (tab.classList.contains("active")) {
          tab.insertAdjacentElement("afterend", tabPanes[index]);
        }
      });
    } else {
      tabPanes.forEach((pane) => {
        if (pane.parentNode !== tabContent) {
          tabContent.appendChild(pane);
        }
      });
    }
  }
  window.addEventListener("resize", MobTabs);
  MobTabs();
});

//affix number
window.addEventListener("scroll", checkActive);
window.addEventListener("DOMContentLoaded", checkActive);
function checkActive() {
  const numItems = document.querySelectorAll(".num");  
  const viewportCenter = window.innerHeight / 2;
  let foundActive = false;
  numItems.forEach((item) => {
    const rect = item.getBoundingClientRect();
    if (rect.top <= viewportCenter && rect.bottom >= viewportCenter) {
      item.classList.add("active");
      foundActive = true;
    } else {
      item.classList.remove("active");
    }
  });
  if (!foundActive && numItems.length > 0) {
    numItems[0].classList.add("active");
  }
}

//faq section
document.addEventListener('DOMContentLoaded', function () {
  const questions = document.querySelectorAll('.faq-question');
  const answersCol = document.getElementById('faqAnswers');
  const faqContainer = document.getElementById('faqQuestions');
  if (questions.length > 0) {
    questions[0].classList.add('active');
  }
  function isMobile() {
    return window.innerWidth < 768; 
  }
  function realignAnswer(activeQuestion) {
    if (!activeQuestion) return;
    const targetId = activeQuestion.getAttribute('data-bs-target');
    const targetElement = document.querySelector(targetId);
    if (isMobile()) {
      activeQuestion.insertAdjacentElement("afterend", targetElement);
      targetElement.style.marginTop = "0";
      targetElement.style.marginLeft = "0";
      answersCol.style.marginTop = "0"; 
    } else {      
      answersCol.appendChild(targetElement);
      const questionRect = activeQuestion.getBoundingClientRect();
      const containerRect = faqContainer.getBoundingClientRect();
      const offset = questionRect.top - containerRect.top;
      answersCol.style.marginTop = offset + 'px';
    }
  }
  questions.forEach(question => {
    question.addEventListener('click', function (event) {
      event.preventDefault();
      const targetId = this.getAttribute('data-bs-target');
      const targetElement = document.querySelector(targetId);
      const collapseElements = document.querySelectorAll('.collapse.show');
      collapseElements.forEach(item => {
        if (item !== targetElement) {
          bootstrap.Collapse.getOrCreateInstance(item).hide();
        }
      });
      bootstrap.Collapse.getOrCreateInstance(targetElement).toggle();
      questions.forEach(q => q.classList.remove('active'));
      this.classList.add('active');
      realignAnswer(this);
    });
  });
  window.addEventListener("resize", () => {
    const active = document.querySelector('.faq-question.active');
    if (active) {
      realignAnswer(active);
    }
  });
});

//carousel with 4 || 3 items and auto navigation and indicators and also single slider with autoplay
document.addEventListener("DOMContentLoaded", () => {
  const carousels = document.querySelectorAll(".carousel-container");
  carousels.forEach((carousel) => {
    const items = Array.from(carousel.querySelectorAll(".item-contain"));
    const indicators = carousel.querySelector(".scro-ind");
    const prevBtn = carousel.querySelector(".prevBtn");
    const nextBtn = carousel.querySelector(".nextBtn");
    let itemsPerPage = parseInt(carousel.dataset.itemsPerPage) || 4;
    let currentPage = 0;
    let navDirection = "right";
    const updateItemsPerPage = () => {
      const base = parseInt(carousel.dataset.itemsPerPage) || 4;
      if (window.innerWidth <= 575) itemsPerPage = 1;
      else if (window.innerWidth <= 991) itemsPerPage = Math.min(2, base);
      else itemsPerPage = base;
      items.forEach(item => {
        const style = getComputedStyle(item);
        const marginLeft = parseFloat(style.marginLeft) || 0;
        const marginRight = parseFloat(style.marginRight) || 0;
        const totalMargin = marginLeft + marginRight;
        item.style.flex = `0 0 calc(${100 / itemsPerPage}% - ${totalMargin}px)`;
      });
      createIndicators();
      updateCarousel();
    };
    const updateCarousel = () => {
      const totalPages = Math.ceil(items.length / itemsPerPage);
      currentPage = Math.min(currentPage, totalPages - 1);
      items.forEach((item, i) => {
        const visible = i >= currentPage * itemsPerPage && i < (currentPage + 1) * itemsPerPage;
        item.style.display = visible ? "block" : "none";
        item.classList.remove("slide-in-left", "slide-in-right");
        if (visible) item.classList.add(navDirection === "right" ? "slide-in-right" : "slide-in-left");
      });
      if (indicators) {
        indicators.querySelectorAll(".indicator").forEach((ind, i) => ind.classList.toggle("active", i === currentPage));
      }
      if (prevBtn) prevBtn.classList.toggle("active", currentPage > 0);
      if (nextBtn) nextBtn.classList.toggle("active", currentPage < totalPages - 1);
    };
    const createIndicators = () => {
      if (!indicators) return;
      const totalPages = Math.ceil(items.length / itemsPerPage);
      indicators.innerHTML = "";
      for (let i = 0; i < totalPages; i++) {
        const ind = document.createElement("span");
        ind.className = "indicator";
        ind.addEventListener("click", () => {
          navDirection = i > currentPage ? "right" : "left";
          currentPage = i;
          updateCarousel();
        });
        indicators.appendChild(ind);
      }
    };
    if (carousel.dataset.autoplay === "true") {
      setInterval(() => {
        const totalPages = Math.ceil(items.length / itemsPerPage);
        navDirection = "right";
        currentPage = (currentPage + 1) % totalPages;
        updateCarousel();
      }, 3000);
    }
    prevBtn?.addEventListener("click", () => {
      navDirection = "left";
      currentPage = currentPage > 0 ? currentPage - 1 : Math.ceil(items.length / itemsPerPage) - 1;
      updateCarousel();
    });
    nextBtn?.addEventListener("click", () => {
      navDirection = "right";
      const totalPages = Math.ceil(items.length / itemsPerPage);
      currentPage = currentPage < totalPages - 1 ? currentPage + 1 : 0;
      updateCarousel();
    });
    window.addEventListener("resize", updateItemsPerPage);
    updateItemsPerPage();
    updateCarousel();
  });
});

//case study scroll
window.addEventListener("scroll", function () {
  const section = document.querySelector(".case-sc");
  const affixWrapper = section.querySelector(".case-affix");
  const heading = section.querySelector(".case-head1");
  const elements = affixWrapper.querySelectorAll(".casebx");
  const sectionTop = section.offsetTop;
  const sectionHeight = section.offsetHeight;
  const scrollY = window.scrollY;
  const offsetTop = 20;
  if (scrollY > sectionTop - offsetTop && scrollY < sectionTop + sectionHeight) {
    heading.style.position = "sticky";
    heading.style.top = "50px";
    heading.style.zIndex = "1";
    elements.forEach((item, index) => {
      const initialTop = 200; 
      const gap = 30; 
      item.style.position = "sticky";
      item.style.top = `${initialTop + index * (gap + 1)}px`; 
      item.style.zIndex = `${1 + index}`;
    });
  } else {
    heading.style.position = "";
    heading.style.top = "";
    heading.style.zIndex = "";
    elements.forEach(item => {
      item.style.position = "";
      item.style.top = "";
      item.style.zIndex = "";
    });
  }
});