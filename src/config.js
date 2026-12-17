export const config = {
  "title": "AI Hotel Concierge & Reservations",
  "subtitle": "Guest inquiry and room reservation operations",
  "domain": "Hospitality",
  "accent": "#7c3aed",
  "secondary": "#ec4899",
  "entity": "reservation",
  "features": [
    "Live room allocation checks",
    "Availability-aware reservation holds",
    "Confirm or cancel booking requests",
    "Guest-friendly concierge answers"
  ],
  "records": [
    {
      "id": "HT-2101",
      "customer": "Sofia Garcia",
      "subject": "Deluxe King · 2 nights",
      "channel": "Website",
      "priority": "High",
      "status": "requested",
      "detail": "2 guests · 20–22 December · Late check-in requested.",
      "room": "Deluxe King",
      "nights": 2,
      "rate": 189
    },
    {
      "id": "HT-2102",
      "customer": "Oliver Brown",
      "subject": "Garden Suite · 3 nights",
      "channel": "Phone",
      "priority": "Medium",
      "status": "requested",
      "detail": "2 guests · 23–26 December · Breakfast question.",
      "room": "Garden Suite",
      "nights": 3,
      "rate": 279
    },
    {
      "id": "HT-2103",
      "customer": "Leila Ahmed",
      "subject": "Deluxe King · 1 night",
      "channel": "Chat",
      "priority": "Medium",
      "status": "requested",
      "detail": "1 guest · 24–25 December · Airport transfer question.",
      "room": "Deluxe King",
      "nights": 1,
      "rate": 189
    }
  ],
  "steps": [
    "Receive guest inquiry",
    "Check demo room inventory",
    "Quote rate and policy",
    "Place temporary hold",
    "Confirm or cancel + audit"
  ],
  "outcome": "All reservation flows are simulated; no real hotel inventory or payments.",
  "metrics": [
    "Open inquiries",
    "Available room units",
    "Confirmed reservations",
    "Held reservations"
  ],
  "slug": "ai-hotel-concierge-reservation-agent",
  "actions": [
    {
      "key": "quote",
      "label": "Check & quote"
    },
    {
      "key": "hold",
      "label": "Hold room"
    },
    {
      "key": "confirm",
      "label": "Confirm booking"
    },
    {
      "key": "cancel",
      "label": "Cancel request"
    }
  ]
};
function apply(record,action,{records}){
 const allowed={quote:['requested'],hold:['quoted'],confirm:['held'],cancel:['requested','quoted','held','confirmed']};
 if(!allowed[action]?.includes(record.status))throw new Error(`Cannot ${action} a ${record.status} reservation`);
 if(action==='quote'){record.status='quoted';record.total=record.nights*record.rate;record.note=`Indicative quote: $${record.total} for ${record.nights} night(s). Taxes and dates are illustrative.`;}
 if(action==='hold'){
   const capacity=record.room==='Garden Suite'?1:2;
   const occupied=records.filter(r=>r.id!==record.id&&r.room===record.room&&['held','confirmed'].includes(r.status)).length;
   if(occupied>=capacity)throw new Error(`No ${record.room} inventory available in demo`);
   record.status='held';record.note='A simulated room unit was held (in memory).';
 }
 if(action==='confirm'){record.status='confirmed';record.note='Simulated reservation confirmed. No PMS or payment integration.';}
 if(action==='cancel'){record.status='cancelled';record.note='Request cancelled and room allocation released, if held.';}
 return record.note;
}
config.apply=apply;
