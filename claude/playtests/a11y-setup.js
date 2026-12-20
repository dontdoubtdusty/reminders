// Big Nudgy: four reminders (once, weekly, monthly) and one weekly that is done for now
module.exports = async t => {
  await t.ev(`(() => { for (const [t1, rep] of [['Call the dentist',''],['Water the plants','week'],['Pay the water bill','month'],['Take out the recycling','week'],['Change the furnace filter','month']]) S.items.push({id:uid(),t:t1,rep,due:''});
    const r = S.items[3]; r.due = nextDue(r); save(); R(); })()`);
};
