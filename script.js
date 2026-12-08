const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    menuToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.textContent = isOpen ? '×' : '☰';
    });
    navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.textContent = '☰';
    }));

    document.getElementById('whatsappForm').addEventListener('submit', function(event) {
      event.preventDefault();
      const nombre = document.getElementById('nombre').value.trim();
      const consultorio = document.getElementById('consultorio').value.trim();
      const telefono = document.getElementById('telefono').value.trim();
      const servicio = document.getElementById('servicio').value;
      const mensaje = document.getElementById('mensaje').value.trim();
      const texto = `Hola, DENTALAB. Me gustaría solicitar información.%0A%0A*Nombre:* ${encodeURIComponent(nombre)}%0A*Consultorio:* ${encodeURIComponent(consultorio)}%0A*Teléfono:* ${encodeURIComponent(telefono || 'No proporcionado')}%0A*Servicio:* ${encodeURIComponent(servicio)}%0A*Mensaje:* ${encodeURIComponent(mensaje)}`;
      window.open(`https://wa.me/525525092162?text=${texto}`, '_blank', 'noopener');
    });

    document.getElementById('year').textContent = new Date().getFullYear();
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
