// RMA CLUB - Interactive Scripts
document.addEventListener('DOMContentLoaded', () => {
  // Mobile Navigation Toggle
  const menuToggle = document.querySelector('.rma-menu-toggle');
  const navMenu = document.querySelector('.rma-nav');
  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', !isExpanded);
      navMenu.classList.toggle('show');
    });
  }

  // Floating Chat Bubble
  const chatBubble = document.getElementById('chatBubble');
  if (chatBubble) {
    chatBubble.addEventListener('click', () => {
      window.open('https://www.facebook.com/profile.php?id=61581827856845&locale=vi_VN', '_blank');
    });
  }

  // Year Tabs & Live Search / Team Filter on Directory Page
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.year-panel');
  const searchInput = document.getElementById('memberSearchInput');
  const teamCards = document.querySelectorAll('.team-card[data-team-filter]');

  let currentYear = 'tab2026';
  let currentTeamFilter = 'all';

  function applyFilters() {
    const keyword = searchInput ? searchInput.value.trim().toLowerCase() : '';

    tabPanels.forEach(panel => {
      if (panel.id !== currentYear) {
        panel.style.display = 'none';
        return;
      }
      panel.style.display = 'block';

      const cards = panel.querySelectorAll('.member-card');
      let visibleCount = 0;

      cards.forEach(card => {
        const name = (card.dataset.name || '').toLowerCase();
        const role = (card.dataset.role || '').toLowerCase();
        const memberClass = (card.dataset.class || '').toLowerCase();
        const memberId = (card.dataset.id || '').toLowerCase();
        const teamCategory = (card.dataset.team || '').toLowerCase();

        const matchesKeyword =
          !keyword ||
          name.includes(keyword) ||
          role.includes(keyword) ||
          memberClass.includes(keyword) ||
          memberId.includes(keyword);

        const matchesTeam =
          currentTeamFilter === 'all' || teamCategory.includes(currentTeamFilter.toLowerCase());

        if (matchesKeyword && matchesTeam) {
          card.style.display = 'flex';
          visibleCount++;
        } else {
          card.style.display = 'none';
        }
      });

      const emptyMsg = panel.querySelector('.empty-filter-msg');
      if (emptyMsg) {
        emptyMsg.style.display = visibleCount === 0 ? 'block' : 'none';
      }
    });
  }

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      tabButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentYear = btn.dataset.target;
      applyFilters();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', applyFilters);
  }

  teamCards.forEach(card => {
    card.addEventListener('click', (e) => {
      e.preventDefault();
      const filterVal = card.dataset.teamFilter;
      if (currentTeamFilter === filterVal) {
        currentTeamFilter = 'all';
        card.classList.remove('active-filter');
      } else {
        teamCards.forEach(c => c.classList.remove('active-filter'));
        currentTeamFilter = filterVal;
        card.classList.add('active-filter');
      }
      applyFilters();
      const controls = document.querySelector('.controls-bar');
      if (controls) {
        controls.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
});
