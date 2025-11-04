import ticketImg from '../images/ticket.webp';
export default function Ticket() {
  return (
    <>
      <h2>Find your movie ticket here</h2>
      <img src={ticketImg} alt="Movie Ticket" style={{ maxWidth: '100%' }} />
    </>
  );
}
