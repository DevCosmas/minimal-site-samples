(function () {
  /* PDF preview window */
  var modal = document.getElementById('pdfModal');
  if (modal) {
    var frame = document.getElementById('pdfFrame');
    var title = document.getElementById('modalTitle');
    var kicker = document.getElementById('modalKicker');
    var openTab = document.getElementById('modalOpenTab');
    var download = document.getElementById('modalDownload');
    var lastFocus = null;

    var openPdf = function (pdf, name, label) {
      lastFocus = document.activeElement;
      title.textContent = name;
      kicker.textContent = label;
      frame.src = pdf;
      openTab.href = pdf;
      download.href = pdf;
      download.setAttribute('download', pdf.split('/').pop());
      modal.classList.add('open');
      document.body.classList.add('modal-open');
      modal.querySelector('.close').focus();
    };
    var closeModal = function () {
      modal.classList.remove('open');
      document.body.classList.remove('modal-open');
      frame.src = 'about:blank';
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    };

    document.querySelectorAll('.shot, .sample-shot').forEach(function (el) {
      if (!el.dataset.pdf) return;
      el.addEventListener('click', function () {
        openPdf(el.dataset.pdf, el.dataset.title, el.dataset.kicker);
      });
    });
    document.querySelectorAll('[data-open]').forEach(function (el) {
      el.addEventListener('click', function (e) {
        e.preventDefault();
        openPdf(el.dataset.open, el.dataset.title, el.dataset.kicker);
      });
    });
    modal.querySelectorAll('[data-close]').forEach(function (el) {
      el.addEventListener('click', closeModal);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
    });
  }

  /* Offline project brief builder */
  var form = document.getElementById('briefForm');
  if (form) {
    var result = document.getElementById('briefResult');
    var summary = document.getElementById('briefSummary');
    var copyBtn = document.getElementById('copyBrief');
    var editBtn = document.getElementById('editBrief');
    var briefText = '';

    var clean = function (value) {
      return String(value || '').replace(/[<>]/g, '').trim() || 'Not specified';
    };

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      var data = new FormData(form);
      var rows = [
        ['Name', clean(data.get('name'))],
        ['Email', clean(data.get('email'))],
        ['Brand / company', clean(data.get('company'))],
        ['Industry', clean(data.get('industry'))],
        ['Budget', clean(data.get('budget'))],
        ['Timeline', clean(data.get('timeline'))],
        ['The project', clean(data.get('message'))]
      ];
      summary.innerHTML = '';
      briefText = '';
      rows.forEach(function (row) {
        var div = document.createElement('div');
        var span = document.createElement('span');
        var b = document.createElement('b');
        span.textContent = row[0];
        b.textContent = row[1];
        div.appendChild(span);
        div.appendChild(b);
        summary.appendChild(div);
        briefText += row[0] + ': ' + row[1] + '\n';
      });
      var name = clean(data.get('name')).split(' ')[0];
      document.getElementById('briefResultTitle').textContent = 'Your brief is ready, ' + name + '.';
      form.hidden = true;
      result.hidden = false;
      result.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });

    if (editBtn) {
      editBtn.addEventListener('click', function () {
        result.hidden = true;
        form.hidden = false;
        form.querySelector('input, select, textarea').focus();
      });
    }
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        var done = function () {
          copyBtn.textContent = 'Copied ✓';
          window.setTimeout(function () { copyBtn.textContent = 'Copy brief'; }, 1800);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(briefText).then(done, function () { fallbackCopy(); });
        } else { fallbackCopy(); }
        function fallbackCopy() {
          var area = document.createElement('textarea');
          area.value = briefText;
          area.style.position = 'fixed';
          area.style.opacity = '0';
          document.body.appendChild(area);
          area.select();
          try { document.execCommand('copy'); done(); } catch (err) { copyBtn.textContent = 'Select the summary to copy'; }
          document.body.removeChild(area);
        }
      });
    }
  }
})();
