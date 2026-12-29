// Open a ready workspace straight in BACManager (bacmanager:// link, BACManager 1.4.9 or newer).
// Written by tools/web-research/open-in-app.js — edit it there.
(function () {
  var FILES = ["Daikin_iTM_VRV_BACnet.json","Mitsubishi_AE-200_BACnet.json","Daikin_MicroTech_III_Chiller_BACnet.json","Trane_Symbio_700_RTU_BACnet.json","AAON_VCCX2_RTU_BACnet.json","Lennox_CORE_RTU_BACnet.json","Lochinvar_Crest_Boiler_BACnet.json","Belimo_Energy_Valve_BACnet.json","Grundfos_MAGNA3_CIM_BACnet.json","Wilo_Stratos_MAXO_CIF_BACnet.json","ABB_ACH580_Drive_BACnet.json","Schneider_ATV600_Drive_BACnet.json","BASrouter_MSTP_Plant_BACnet.json","BACnet_Priority_Overview.json","AHU_BACnet_MQTT_HomeAssistant.json","Siemens_SINAMICS_G120P_BACnet.json","Accuenergy_Acuvim_II_BACnet.json","Danfoss_FC102_Drive_BACnet.json","Swegon_GOLD_AHU_BACnet.json","Systemair_Access_AHU_BACnet.json","KMC_Conquest_VAV_BACnet.json","Carrier_30RC_Chiller_BACnet.json","York_YLAA_Chiller_BACnet.json","Liebert_iCOM_BACnet.json","Yaskawa_HV600_Drive_BACnet.json","LG_Multi_V_ACP_BACnet.json","Viessmann_Vitocrossal_200_BACnet.json","Veris_E51_BACnet.json","Schneider_SE8300_Room_Controller_BACnet.json","AERCO_Benchmark_Edge_BACnet.json","Samsung_DMS_2_5_BACnet.json","Komfovent_C6_AHU_BACnet.json","Honeywell_TB3026B_BACnet.json","ONICON_System-10_BTU_Meter_BACnet.json","Belimo_VAV-Compact_LMV-D3-MOD_BACnet.json","ABB_ACH550_Drive_BACnet.json","Trane_IntelliPak_Symbio800_BACnet.json","APC_Smart-UPS_BACnet.json","Carrier_RTU_Open_BACnet.json"];
  var done = {};
  [].forEach.call(document.querySelectorAll('a[download][href$=".json"]'), function (a) {
    var file = (a.getAttribute('href') || '').replace(/^.*\//, '');
    if (FILES.indexOf(file) < 0 || done[file]) return;
    done[file] = 1;
    var b = document.createElement('a');
    b.href = 'bacmanager://open?ws=' + encodeURIComponent(file);
    b.className = a.className;
    b.setAttribute('data-open-ws', file);
    b.textContent = '\u25B6 Open in BACManager';
    b.title = 'Opens this workspace in BACManager 1.4.9 or newer on this PC (asks before replacing yours)';
    if (!a.className) b.style.marginRight = '0.8rem';
    // an inline button wraps over its neighbour on a phone (2026-12-22)
    else if (getComputedStyle(a).display === 'inline') [a, b].forEach(function (x) { x.style.display = 'inline-block'; x.style.margin = '0.25rem 0.15rem'; });
    b.addEventListener('click', function () {
      // An older version, or none, does not know the link: nothing opens, or
      // Windows offers to look for an app (which takes the focus, so the focus
      // tells nothing). Unless the page went away, say what the button needs.
      setTimeout(function () {
        if (document.hidden || document.getElementById('oia-note-' + file)) return;
        var n = document.createElement('div');
        n.id = 'oia-note-' + file;
        n.style.cssText = 'font-size:0.9rem;line-height:1.5;margin:0.8rem 0;padding:0.8rem 1rem;border:2px solid #F2A900;background:rgba(242,169,0,0.12);border-radius:3px;color:inherit';
        // the page's own download button for this app: its link (and version) is the current release
        var dl = document.querySelector('a.btn-primary[data-dl*="BACManager.Setup"]') || document.querySelector('a[data-dl*="BACManager.Setup"]');
        var url = dl ? dl.getAttribute('data-dl') : '';
        var now = (url.match(/(\d+(?:\.\d+)+)\.exe$/) || [])[1] || '';
        var p = document.createElement('div');
        p.innerHTML = 'Nothing opened? This button needs <b>BACManager 1.4.9 or newer</b> on this PC. With an older version, or none, download the new version &mdash; it installs over the old one and keeps your licence:';
        n.appendChild(p);
        var d = document.createElement('a');
        if (url) { d.href = '#download'; d.setAttribute('data-dl', url); } else d.href = '/#download';
        d.className = (dl && dl.className) || b.className;
        d.style.display = 'inline-block'; d.style.margin = '0.6rem 0 0.4rem';
        d.textContent = '\u2B07 Download BACManager' + (now ? ' ' + now : '');
        d.addEventListener('click', function () { try { if (typeof gtag === 'function') gtag('event', 'trial_download', { event_category: 'Download', event_label: 'BACManager-OpenInApp-Fallback', value: 1 }); } catch (e) {} });
        n.appendChild(d);
        var o = document.createElement('div');
        o.style.cssText = 'font-size:0.8rem;opacity:0.8';
        o.innerHTML = 'Or download the .json file below and open it with <i>Open workspace</i> &mdash; <a href="/workspace.html" style="color:inherit">how workspaces work</a>.';
        n.appendChild(o);
        b.parentNode.insertBefore(n, b.nextSibling && b.nextSibling.nextSibling ? b.nextSibling.nextSibling : null);
      }, 1500);
    });
    a.parentNode.insertBefore(b, a);
    if (a.className) a.parentNode.insertBefore(document.createTextNode(' '), a);
    // under the buttons, once per button row: what a workspace is and how to use it (work list 3.46)
    var row = a.parentNode;
    if (row && row.parentNode && !row.getAttribute('data-ws-help')) {
      row.setAttribute('data-ws-help', '1');
      var h = document.createElement('div');
      h.style.cssText = 'margin:0.7rem 0 0;font-size:0.85rem;line-height:1.5;text-align:' + (getComputedStyle(row).textAlign === 'center' ? 'center' : 'left');
      h.innerHTML = '<a href="/workspace.html" style="color:inherit">What is a workspace? How to open it and connect your device &rarr;</a>';
      row.parentNode.insertBefore(h, row.nextSibling);
    }
  });
})();
