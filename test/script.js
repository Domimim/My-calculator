document.addEventListener('DOMContentLoaded', function() {

  // Grab all inputs
  const itemSizeInput = document.getElementById('itemSize');
  const gapSizeInput = document.getElementById('gapSize');
  const itemsPerSetInput = document.getElementById('itemsPerSet');
  const unitsPerBatchInput = document.getElementById('unitsPerBatch');
  const orderQtyInput = document.getElementById('orderQty');
  const itemsAcrossInput = document.getElementById('itemsAcross');

  // Grab all output spans
  const repeatOut = document.getElementById('repeat');
  const totalRepeatOut = document.getElementById('totalRepeat');
  const totalRepeatMMOut = document.getElementById('totalRepeatMM');
  const distanceInchesOut = document.getElementById('distanceInches');
  const footageOut = document.getElementById('footage');
  const metersOut = document.getElementById('meters');
  const batchesOut = document.getElementById('batches');
  const setsOut = document.getElementById('sets');

  function calculate() {
    // Convert inputs to floats
    let itemSize = parseFloat(itemSizeInput.value) || 0;
    let gapSize = parseFloat(gapSizeInput.value) || 0;
    let itemsPerSet = parseFloat(itemsPerSetInput.value) || 0;
    let unitsPerBatch = parseFloat(unitsPerBatchInput.value) || 0;
    let orderQty = parseFloat(orderQtyInput.value) || 0;
    let itemsAcross = parseFloat(itemsAcrossInput.value) || 0;

    // Calculations
    let repeat = itemSize + gapSize;
    let totalRepeat = repeat * itemsPerSet;
    let totalRepeatMM = totalRepeat * 25.4;

    let distanceInches = repeat * unitsPerBatch;
    let footage = distanceInches / 12;
    let meters = footage * 0.3048;

    let batches = unitsPerBatch !== 0 ? orderQty / unitsPerBatch : 0;
    let sets = itemsAcross !== 0 ? batches / itemsAcross : 0;

    // Display results
    repeatOut.textContent = repeat;
    totalRepeatOut.textContent = totalRepeat;
    totalRepeatMMOut.textContent = totalRepeatMM;
    distanceInchesOut.textContent = distanceInches;
    footageOut.textContent = footage.toFixed(2);
    metersOut.textContent = meters.toFixed(2);
    batchesOut.textContent = batches;
    setsOut.textContent = sets;
  }

  // Auto-calculate as the user types
  [itemSizeInput, gapSizeInput, itemsPerSetInput, unitsPerBatchInput, orderQtyInput, itemsAcrossInput].forEach(input => {
    input.addEventListener('input', calculate);
  });

});