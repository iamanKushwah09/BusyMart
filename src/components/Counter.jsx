const numberFormat = new Intl.NumberFormat('en-US');

export default function Counter({ value, suffix = '' }) {
  return <span className="tabular-nums">{numberFormat.format(value)}{suffix}</span>;
}
