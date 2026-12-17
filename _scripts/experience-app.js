document.addEventListener("alpine:init", () => {
  Alpine.store("projectModal", {
    isOpen: false,
    project: null,
    companyName: "",
    companyLogo: "",
    position: "",
    location: "",
    period: "",
    media: [],
    activeMediaIndex: 0,
    open(project, company = {}) {
      const sourceFiles = [
        ...(project.mediaFiles || []),
        ...(project.showcaseMedia ? [project.showcaseMedia] : []),
      ];
      const files = Array.from(new Set(sourceFiles));

      this.project = project;
      this.companyName =
        company.companyName || company.company || project.companyName || "";
      this.companyLogo =
        company.logo ||
        project.employerLogo ||
        project.companyLogo ||
        project.logo ||
        "";
      this.position = company.position || project.companyPosition || "";
      this.location = company.location || project.companyLocation || "";
      const dates =
        project.dates || company.period || project.companyPeriod;
      this.period = dates
        ? [dates.start, dates.end].filter(Boolean).map((date) => date.slice(0, 4)).join(" – ")
        : "";
      this.media = files.map((src) => {
        const isYoutube = /youtube(?:-nocookie)?\.com\/embed\//i.test(src);
        const name = isYoutube
          ? "Video YouTube"
          : src.split("/").pop().split(/[?#]/)[0];
        return {
          src,
          name,
          type: isYoutube
            ? "youtube"
            : /\.(mp4|webm|ogg)$/i.test(name)
              ? "video"
              : "image",
        };
      });
      this.activeMediaIndex = 0;
      this.isOpen = true;
    },
    selectMedia(index) {
      this.activeMediaIndex = index;
    },
    close() {
      this.isOpen = false;
    },
  });

  Alpine.data("experienceApp", () => ({
    experiences: [],
    search: "",
    selectedFilter: "",
    selectedYear: "",
    selectedCompany: "",
    async init() {
      try {
        if (!experiences) throw new Error("No se pudo cargar el JSON");
        this.experiences = experiences;
        console.log("Experiencias cargadas:", this.experiences);
      } catch (error) {
        console.error(error);
        this.experiences = [];
      }
    },
    get showcaseProjects() {
      return this.experiences.flatMap((company) =>
        (company.projects || [])
          .filter((project) => project.showcase)
          .map((project) => ({
            ...project,
            companyName: company.company,
            companyPosition: company.position,
            companyLocation: company.location,
            companyPeriod: company.period,
            employerLogo: company.logo || "",
            companyLogo: project.logo || company.logo || "",
            media:
              project.showcaseMedia ||
              (project.mediaFolder
                ? `${project.mediaFolder}/featured.mp4`
                : ""),
          })),
      );
    },
    getYear(value) {
      const yearText = String(value ?? "").slice(0, 4);
      const year = Number(yearText);
      return /^\d{4}$/.test(yearText) && year > 0 ? year : null;
    },
    yearsInRange(dates) {
      const startYear = this.getYear(dates?.start);
      const endYear = this.getYear(dates?.end);
      if (startYear === null && endYear === null) return [];

      const firstYear = startYear ?? endYear;
      const lastYear = endYear ?? startYear;
      if (firstYear > lastYear) return [];

      return Array.from(
        { length: lastYear - firstYear + 1 },
        (_, index) => firstYear + index,
      );
    },
    yearsForProject(company, project) {
      const projectYears = this.yearsInRange(project?.dates);
      return projectYears.length
        ? projectYears
        : this.yearsInRange(company?.period);
    },
    yearsForExperience(company) {
      const projects = Array.isArray(company?.projects) ? company.projects : [];
      if (!projects.length) return this.yearsInRange(company?.period);

      return Array.from(
        new Set(
          projects.flatMap((project) =>
            this.yearsForProject(company, project),
          ),
        ),
      ).sort((a, b) => b - a);
    },
    formatExperiencePeriod(company) {
      const startYear = this.getYear(company?.period?.start);
      const endYear = this.getYear(company?.period?.end);
      if (startYear === null && endYear === null) return "Fechas no registradas";

      const start = startYear ?? "Inicio pendiente";
      const end = endYear ?? "Actualidad";
      return `${start} – ${end}`;
    },
    selectExperienceYear(company, year) {
      this.selectedYear = year;
      if (this.selectedCompany) this.selectedCompany = company.id;
    },
    get availableYears() {
      return Array.from(
        new Set(
          this.experiences.flatMap((company) =>
            this.yearsForExperience(company),
          ),
        ),
      ).sort((a, b) => b - a);
    },
    matchesSelectedYear(company) {
      if (!this.selectedYear) return true;

      return this.yearsForExperience(company).includes(
        Number(this.selectedYear),
      );
    },
    projectsForSelectedFilters(company) {
      const projects = Array.isArray(company?.projects) ? company.projects : [];
      return projects.filter((project) => {
        const matchesYear =
          !this.selectedYear ||
          this.yearsForProject(company, project).includes(
            Number(this.selectedYear),
          );
        const matchesTechnology =
          !this.selectedFilter ||
          (project.technologies || []).includes(this.selectedFilter);
        return matchesYear && matchesTechnology;
      });
    },
    get availableFilters() {
      const filters = new Set();
      this.experiences.forEach((company) => {
        (company.projects || []).forEach((project) => {
          (project.technologies || []).forEach((tech) => filters.add(tech));
        });
      });
      return Array.from(filters).sort();
    },
    get filteredExperiences() {
      const query = this.search.trim().toLowerCase();
      return this.experiences.filter((company) => {
        const matchesYear = this.matchesSelectedYear(company);
        const matchesCompany =
          !this.selectedCompany || company.id === this.selectedCompany;
        const companyText =
          `${company.company} ${company.position}`.toLowerCase();
        const matchesQuery =
          !query ||
          companyText.includes(query) ||
          (company.projects || []).some((project) => {
            const projectText = [
              project.name,
              project.description,
              ...(project.technologies || []),
            ]
              .join(" ")
              .toLowerCase();
            return projectText.includes(query);
          });

        const matchesFilter =
          !this.selectedFilter ||
          (company.projects || []).some((project) =>
            (project.technologies || []).includes(this.selectedFilter),
          );

        return (
          matchesYear &&
          matchesCompany &&
          matchesQuery &&
          matchesFilter
        );
      });
    },
  }));
});
