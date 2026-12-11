import PriceCard from "./PriceCard";

/** Прайс-лист Усадьбы Ушмор (popup #price-ushmor). */
export default function PriceUshmor() {
  return (
    <PriceCard
      id="price-ushmor"
      variant="ushmor"
      title="Усадьба Ушмор"
      rows={[
        { name: "Аренда усадьбы Ушмор (гостевой дом)", price: "150 000 ₽ / сутки" },
        { name: "Аренда усадьбы Ушмор (Графский дом)", price: "300 000 ₽ / сутки" },
        { name: "Аренда усадьбы на Пре", price: "150 000 ₽ / сутки" },
        { name: "Фотосессия", price: "от 25 000 ₽" },
        { name: "Аренда зимнего сада", price: "от 300 000 ₽" },
      ]}
      notes={["Если гостей на мероприятии больше, чем предусмотрено основных мест в усадьбе, условия аренды оговариваются отдельно."]}
    />
  );
}
