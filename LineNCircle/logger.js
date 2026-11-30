const GAS_URL = "https://script.google.com/macros/s/AKfycbzNVfxwVRRmVMLgEaMDzLDrBf-ZrKuTinwz8YIRVVJ0bVQ3Vx8rKPDVVmtVh8OquMcFhw/exec";

window.MathLogger = {
  startTime: Date.now(),
  reset() { this.startTime = Date.now(); },
  send(unit, question, result) {
    const cls = localStorage.getItem('math_stu_cls') || '';
    const no = localStorage.getItem('math_stu_no') || '';
    const name = localStorage.getItem('math_stu_name') || '';
    const duration = Math.round((Date.now() - this.startTime) / 1000);

    fetch(GAS_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ unit, cls, no, name, question, result, duration })
    }).catch(err => console.error('紀錄失敗:', err));
  }
};
