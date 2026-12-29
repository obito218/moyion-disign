  /* Jours fériés en France métropolitaine, calculés pour chaque année (Pâques : algorithme de Meeus). */
  function isHoliday(d) {
    var y = d.getUTCFullYear(), key = (d.getUTCMonth() + 1) + '-' + d.getUTCDate();
    if (['1-1', '5-1', '5-8', '7-14', '8-15', '11-1', '11-11', '12-25'].indexOf(key) !== -1) return true;
    var a = y % 19, b = Math.floor(y / 100), c = y % 100;
    var h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30;
    var l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - (c % 4)) % 7;
    var m = Math.floor((a + 11 * h + 22 * l) / 451);
    var easter = Date.UTC(y, Math.floor((h + l - 7 * m + 114) / 31) - 1, ((h + l - 7 * m + 114) % 31) + 1);
    var diff = Math.round((d.getTime() - easter) / 86400000);
    return diff === 1 || diff === 39 || diff === 50; /* lundi de Pâques, Ascension, lundi de Pentecôte */
  }

