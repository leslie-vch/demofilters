import { useMemo, useState } from "react";
import "./filters-modal.scss";

type SectionKey =
  | "categorias"
  | "fechas"
  | "formaPago"
  | "dondeComprar"
  | "ubicacion";

type FiltersState = {
  categorias: string[];
  fechas: string[];
  formaPago: string[];
  dondeComprar: string[];
  ubicacion: string[];
};

type AccordionItemProps = {
  title: string;
  summary: string;
  isOpen: boolean;
  onClick: () => void;
  children?: React.ReactNode;
};

const AccordionItem = ({
  title,
  summary,
  isOpen,
  onClick,
  children,
}: AccordionItemProps) => {
  return (
    <div className={`filterItem ${isOpen ? "filterItem--open" : ""}`}>
      <button
        type="button"
        className="filterItem__header"
        onClick={onClick}
        aria-expanded={isOpen}
      >
        <span className="filterItem__title">{title}</span>
        <span className="filterItem__summary">{summary}</span>
      </button>

      {isOpen && <div className="filterItem__content">{children}</div>}
    </div>
  );
};

type OptionRowProps = {
  label: string;
  description?: string;
  checked: boolean;
  onToggle: () => void;
};

const OptionRow = ({
  label,
  description,
  checked,
  onToggle,
}: OptionRowProps) => {
  return (
    <button
      type="button"
      className={`optionRow ${checked ? "optionRow--active" : ""}`}
      onClick={onToggle}
    >
      <span className="optionRow__icon">{checked ? "✓" : "✦"}</span>

      <span className="optionRow__text">
        <span className="optionRow__label">{label}</span>
        {description && (
          <span className="optionRow__description">{description}</span>
        )}
      </span>
    </button>
  );
};

const DEFAULT_FILTERS: FiltersState = {
  categorias: [],
  fechas: [],
  formaPago: [],
  dondeComprar: [],
  ubicacion: [],
};

const CATEGORY_OPTIONS = [
  { label: "Campañas", description: "Nuevas campañas actuales" },
  { label: "Supermercados", description: "Nuevas campañas actuales" },
  { label: "Moda y accesorios", description: "Nuevas campañas actuales" },
];

const DATE_OPTIONS = ["Hoy", "Esta semana", "Este mes"];
const PAYMENT_OPTIONS = ["Tarjeta", "Débito", "Transferencia"];
const PLACE_OPTIONS = ["Online", "Tienda física", "App"];
const LOCATION_OPTIONS = ["Guayaquil", "Quito", "Cuenca"];

export default function FiltersModal() {
  const [openSection, setOpenSection] = useState<SectionKey | null>("categorias");
  const [filters, setFilters] = useState<FiltersState>(DEFAULT_FILTERS);
  const [search, setSearch] = useState("");

  const toggleSection = (section: SectionKey) => {
    setOpenSection((prev) => (prev === section ? null : section));
  };

  const toggleValue = (section: SectionKey, value: string) => {
    setFilters((prev) => {
      const exists = prev[section].includes(value);

      return {
        ...prev,
        [section]: exists
          ? prev[section].filter((item) => item !== value)
          : [...prev[section], value],
      };
    });
  };

  const clearAll = () => {
    setFilters(DEFAULT_FILTERS);
    setSearch("");
    setOpenSection(null);
  };

  const getSummary = (values: string[], fallback: string) => {
    if (values.length === 0) return fallback;
    if (values.length === 1) return values[0];
    return `${values.length} seleccionadas`;
  };

  const filteredCategories = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return CATEGORY_OPTIONS;

    return CATEGORY_OPTIONS.filter((item) =>
      item.label.toLowerCase().includes(term),
    );
  }, [search]);

  const handleSearch = () => {
    console.log("Filtros aplicados:", filters);
  };

  const previewMap: Record<string, string> = {
  "Campañas": "https://picsum.photos/220/120?random=1",
  "Supermercados": "https://picsum.photos/220/120?random=2",
  "Moda y accesorios": "https://picsum.photos/220/120?random=3",
};

const selectedCategory = filters.categorias[0];
const previewImage = selectedCategory
  ? previewMap[selectedCategory]
  : "https://picsum.photos/220/120?random=10";

return (
  <div className="filtersModal">
    <div className="filtersModal__panel">
      <div className="filtersModal__top">
        <button type="button" className="filtersModal__close" aria-label="Cerrar">
          ×
        </button>
      </div>

      <div className="filtersModal__body">
        <AccordionItem
          title="Categorías"
          summary={getSummary(filters.categorias, "Tipo de oferta")}
          isOpen={openSection === "categorias"}
          onClick={() => toggleSection("categorias")}
        >
          <div className="categoryPanel">
            <div className="searchBox">
              <span className="searchBox__icon">⌕</span>
              <input
                type="text"
                placeholder="Busca promociones"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <span className="categoryPanel__caption">Promociones</span>

            <div className="categoryPanel__list">
              {filteredCategories.map((item) => (
                <OptionRow
                  key={item.label}
                  label={item.label}
                  description={item.description}
                  checked={filters.categorias.includes(item.label)}
                  onToggle={() => toggleValue("categorias", item.label)}
                />
              ))}
            </div>
          </div>
        </AccordionItem>

        <AccordionItem
          title="Fechas"
          summary={getSummary(filters.fechas, "Días de promoción")}
          isOpen={openSection === "fechas"}
          onClick={() => toggleSection("fechas")}
        >
          <div className="simpleOptions">
            {DATE_OPTIONS.map((item) => (
              <OptionRow
                key={item}
                label={item}
                checked={filters.fechas.includes(item)}
                onToggle={() => toggleValue("fechas", item)}
              />
            ))}
          </div>
        </AccordionItem>

        <AccordionItem
          title="Forma de pago"
          summary={getSummary(filters.formaPago, "Cómo pagar")}
          isOpen={openSection === "formaPago"}
          onClick={() => toggleSection("formaPago")}
        >
          <div className="simpleOptions">
            {PAYMENT_OPTIONS.map((item) => (
              <OptionRow
                key={item}
                label={item}
                checked={filters.formaPago.includes(item)}
                onToggle={() => toggleValue("formaPago", item)}
              />
            ))}
          </div>
        </AccordionItem>

        <AccordionItem
          title="Dónde comprar"
          summary={getSummary(filters.dondeComprar, "Lugar de uso")}
          isOpen={openSection === "dondeComprar"}
          onClick={() => toggleSection("dondeComprar")}
        >
          <div className="simpleOptions">
            {PLACE_OPTIONS.map((item) => (
              <OptionRow
                key={item}
                label={item}
                checked={filters.dondeComprar.includes(item)}
                onToggle={() => toggleValue("dondeComprar", item)}
              />
            ))}
          </div>
        </AccordionItem>

        <AccordionItem
          title="Ubicación"
          summary={getSummary(filters.ubicacion, "Ciudad disponible")}
          isOpen={openSection === "ubicacion"}
          onClick={() => toggleSection("ubicacion")}
        >
          <div className="simpleOptions">
            {LOCATION_OPTIONS.map((item) => (
              <OptionRow
                key={item}
                label={item}
                checked={filters.ubicacion.includes(item)}
                onToggle={() => toggleValue("ubicacion", item)}
              />
            ))}
          </div>
        </AccordionItem>

        <div className="previewCard">
          <img
            src={previewImage}
            alt="Vista previa"
            className="previewCard__image"
          />
          <h4 className="previewCard__title">
            {selectedCategory || "Explora promociones"}
          </h4>
          <p className="previewCard__text">
            {selectedCategory
              ? `Promociones activas en ${selectedCategory}`
              : "Selecciona una categoría para ver resultados"}
          </p>
        </div>
      </div>

      <div className="filtersModal__footer">
        <button type="button" className="filtersModal__clear" onClick={clearAll}>
          Limpiar todo
        </button>

        <button type="button" className="filtersModal__search" onClick={handleSearch}>
          <span className="filtersModal__searchIcon">⌕</span>
          Buscar
        </button>
      </div>
    </div>
  </div>
);
}