/* Anonymised, user-supplied OBDeleven report. Each row is a recorded occurrence. */
window.DMC_REPORT = (() => {
  const scans = [
    { time: '19:29', modules: [
      { module: '00 Steering Angle Sensor', faults: [] },
      { module: '01 Engine', faults: [] },
      { module: '03 Brakes', faults: [
        ['01314','Engine control module, please read DTC','intermittent'],
        ['00287','Right-rear ABS wheel speed sensor electrical circuit fault','static'],
        ['00283','Left-front ABS wheel speed sensor electrical circuit fault','static'] ] },
      { module: '04 Steering Angle Sensor', faults: [] },
      { module: '08 Air Conditioning', faults: [
        ['00457','Vehicle electrical control module communication fault','intermittent'],['00229','Refrigerant pressure below lower limit','static'],['01317','Instrument cluster implausible signal','static'],['00819','High-pressure sensor circuit fault','intermittent'] ] },
      { module: '09 Central Electrics', faults: [
        ['01497','Right-front indicator circuit fault','static'],['00985','Right tail light circuit fault','static'],['01834','Left indicator circuit fault','static'],['00446','Insufficient voltage','intermittent'],['01321','Airbag module communication fault','intermittent'],['02195','Instrument panel lighting dimmer circuit fault','intermittent'],['00466','Steering column module communication fault','intermittent'] ] },
      { module: '15 Airbag', faults: [ ['00532','Supply voltage below lower limit','intermittent'],['01317','Instrument cluster communication fault','intermittent'] ] },
      { module: '16 Steering Column', faults: [ ['00446','Insufficient voltage','intermittent'] ] },
      { module: '17 Dashboard', faults: [ ['01299','Diagnostic interface implausible signal','intermittent'],['01314','Engine module communication fault','intermittent'],['01316','ABS module communication fault','intermittent'],['01321','Airbag module communication fault','intermittent'] ] },
      { module: '19 Gateway', faults: [ ['01321','Airbag communication','intermittent'],['00778','Steering angle sensor communication','intermittent'],['01314','Engine module communication','intermittent'],['00381','Instrument cluster data bus communication','intermittent'],['01305','Infotainment data bus communication','intermittent'],['01316','ABS communication','intermittent'],['00466','Steering column communication','intermittent'],['01309','Power steering communication','intermittent'],['00532','Low supply voltage','intermittent'],['01320','Climate control communication','intermittent'],['00457','Vehicle electrical control module communication','intermittent'] ] },
      { module: '25 Immobilizer', faults: [ ['01176','Key implausible signal','intermittent'] ] },
      { module: '44 Steering Assistance', faults: [ ['00778','Steering angle sensor fault','static'],['01314','Engine communication fault','intermittent'] ] },
      { module: '56 Radio', faults: [ ['01044','Incorrect module coding','static'],['00457','Vehicle electrical module communication fault','intermittent'],['00856','Radio antenna open circuit','static'],['00849','Ignition switch S-contact communication fault','intermittent'] ] }
    ] },
    { time: '19:35', modules: [ { module: '01 Engine', faults: [
      ['P1156','MAP sensor circuit short to ground','static'],['P0335','Crankshaft position sensor circuit fault','intermittent'],['P0322','Engine speed input no signal','intermittent'],['P0340','Camshaft position sensor circuit fault','intermittent'],['P1542','EPC throttle angle sensor implausible signal','intermittent'],['P1171','Throttle angle sensor 2 implausible signal','intermittent'],['P1579','Throttle adaptation not started','intermittent'],['U0164','Lost HVAC communication','intermittent'],['P1636','Missing airbag module message','intermittent'],['P1565','Throttle lower stop not reached','intermittent'],['P1250','Fuel level too low','not supplied'] ] } ] }
  ];
  const advice = (module, code, description) => {
    const safety = /^(03 |15 |16 |44 )/.test(module) || /ABS|airbag|steering|indicator|tail light/i.test(description);
    const starting = /P0335|P0322|P0340/.test(code);
    const electrical = /voltage|communication|data bus|circuit/i.test(description);
    return {
      priority: safety || starting ? 'high' : 'medium',
      possibleCauses: electrical ? 'Possible wiring, connector, supply, ground or component issue; further testing is required.' : 'Possible system, wiring or component issue; the recorded code alone does not identify the cause.',
      recommendedTests: safety ? 'Inspect and test the relevant safety system, wiring, supplies and connections; assess safety before driving.' : starting ? 'Inspect the relevant sensor circuit, connections and engine-speed signal after addressing the no-crank condition.' : electrical ? 'Check relevant power, grounds, wiring, connectors and communications against the vehicle specifications.' : 'Inspect and test the affected system using the vehicle specifications before replacing parts.'
    };
  };
  const occurrences = scans.flatMap(scan => scan.modules.flatMap(item => item.faults.map(([code, description, status]) => ({ date: '2026-12-08', time: scan.time, module: item.module, code, description, status, ...advice(item.module, code, description) }))));
  return { vehicle: { make: 'Volkswagen', model: 'Caddy', year: 2006, engine: '1.6 petrol', mileage: 323140, equipment: 'OBDeleven', status: 'Non-operational' }, scans, occurrences,
    mechanical: { observations: ['A new battery was installed; battery voltage reportedly remained acceptable during the session.', 'The original starter motor was exposed to acid, and a replacement starter was installed.', 'The replacement starter produces a high-pitched spinning sound without cranking the engine.'], possibleCauses: ['Starter engagement failure', 'Incorrect replacement starter fitment', 'Flywheel ring gear damage', 'Acid-related damage to nearby wiring'], tests: 'Physically inspect starter fitment, engagement and flywheel ring gear, and inspect nearby wiring for acid damage. Check relevant supplies and grounds under load.' } };
})();
