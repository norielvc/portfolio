module.exports = (req, res) => {
  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Ava Lucia Baptism Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    'UID:ava-lucia-baptism-20261219@invitation',
    'DTSTAMP:20261202T000000Z',
    'DTSTART:20261219T013000Z',
    'DTEND:20261219T070000Z',
    'SUMMARY:Baptism of Ava Lucia M. Cruz',
    'LOCATION:San Antonio de Padua Parish Church\\, Iba\\, Poblacion\\, Hagonoy\\, Bulacan',
    'DESCRIPTION:Church Ceremony (9:30 AM): San Antonio de Padua Parish Church\\nReception (12:00 NN): Balai Zoilo Teresita Private Resort and Events Place\\, Purok 3\\, Iba O\'este\\, Calumpit\\, 3003 Bulacan',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  res.setHeader('Content-Type', 'text/calendar; charset=utf-8');
  res.setHeader('Content-Disposition', 'inline; filename="Ava_Lucia_Baptism.ics"');
  res.setHeader('Cache-Control', 'public, max-age=3600');
  res.status(200).send(icsContent);
};
