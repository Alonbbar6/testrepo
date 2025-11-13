export interface CourseSettingsData {
  id: number;
  badge: string;
  tags: string[];
  price: number;
  visible: boolean;
  slug_url: string;
  start_at: string;
  course_id: number;
  created_at: string;
}

export interface CourseData {
  id: number;
  created_at: string;
  name: string;
  description: string;
  course_settings: CourseSettingsData[];
  modules?: ModuleData[];
}

export interface ModuleData {
  id: number;
  name: string;
  description: string;
  courseId: number;
  index: number;
}

export interface ContentData {
  id: number;
  name: string;
  module_id: number;
  index: number;
  type: "lecture" | "quiz" | "video" | "custom";
  lecture_slug?: string;
}

export interface ProgressData {
  id: number;
  created_at: string;
  course_id: number;
  module_id: number;
  content_id: number;
  user_id: string;
  type: string;
}

// Clases modelo con métodos útiles
export class CourseSettings {
  id: number;
  badge: string;
  tags: string[];
  price: number;
  visible: boolean;
  slugUrl: string;
  startAt: Date;
  courseId: number;
  createdAt: Date;

  constructor(data: CourseSettingsData) {
    this.id = data.id;
    this.badge = data.badge || "";
    this.tags = data.tags || [];
    this.price = data.price || 0;
    this.visible = data.visible;
    this.slugUrl = data.slug_url;
    this.startAt = new Date(data.start_at);
    this.courseId = data.course_id;
    this.createdAt = new Date(data.created_at);
  }

  // Métodos útiles
  get isVisible(): boolean {
    return this.visible;
  }

  get isFree(): boolean {
    return this.price === 0;
  }

  get formattedPrice(): string {
    return this.price === 0 ? "Free" : `$${this.price}`;
  }

  get isStarted(): boolean {
    return new Date() >= this.startAt;
  }

  get formattedStartDate(): string {
    return this.startAt.toLocaleDateString();
  }
}

export class Module {
  id: number;
  name: string;
  description: string;
  courseId: number;
  index: number;

  constructor(data: ModuleData) {
    this.id = data.id;
    this.name = data.name;
    this.description = data.description;
    this.courseId = data.courseId;
    this.index = data.index;
  }

  get shortDescription(): string {
    return this.description.length > 100
      ? this.description.slice(0, 100) + "..."
      : this.description;
  }
}

export class Content {
  id: number;
  name: string;
  type: "lecture" | "quiz" | "video" | "custom";
  moduleId: number;
  index: number;
  lectureSlug?: string;

  constructor(data: ContentData) {
    this.id = data.id;
    this.name = data.name;
    this.type = data.type;
    this.moduleId = data.module_id;
    this.index = data.index;
    this.lectureSlug = data.lecture_slug;
  }

  static fromArray(dataArray: ContentData[]): Content[] {
    return dataArray.map((data) => new Content(data));
  }
}

export class Progress {
  id: number;
  courseId: number;
  moduleId: number;
  contentId: number;
  userId: string;
  type: string;
  finishedAt: Date;

  constructor(data: ProgressData) {
    this.id = data.id;
    this.courseId = data.course_id;
    this.moduleId = data.module_id;
    this.contentId = data.content_id;
    this.userId = data.user_id;
    this.type = data.type;
    this.finishedAt = new Date(data.created_at);
  }

  static fromArray(dataArray: ProgressData[]): Progress[] {
    return dataArray.map((data) => new Progress(data));
  }
}

export class Course {
  id: number;
  name: string;
  description: string;
  createdAt: Date;
  settings: CourseSettings;
  modules: Module[];

  constructor(data: CourseData) {
    this.id = data.id;
    this.name = data.name;
    this.description = data.description;
    this.createdAt = new Date(data.created_at);
    this.settings = new CourseSettings(data.course_settings[0]);
    this.modules = (data.modules || []).map((mod) => new Module(mod));
  }

  get shortDescription(): string {
    return this.description.length > 200
      ? this.description.slice(0, 200) + "..."
      : this.description;
  }

  get isVisible(): boolean {
    return this.settings.isVisible;
  }

  get slug(): string {
    return this.settings.slugUrl;
  }

  get price(): string {
    return this.settings.formattedPrice;
  }

  get isFree(): boolean {
    return this.settings.isFree;
  }

  get isStarted(): boolean {
    return this.settings.isStarted;
  }

  get startDate(): string {
    return this.settings.formattedStartDate;
  }

  get url(): string {
    return `/courses/${this.slug}`;
  }

  get hasModules(): boolean {
    return this.modules.length > 0;
  }

  get moduleCount(): number {
    return this.modules.length;
  }

  get moduleList(): Module[] {
    return this.modules.sort((a, b) => a.index - b.index);
  }

  // Método estático para crear múltiples cursos
  static fromArray(dataArray: CourseData[]): Course[] {
    return dataArray.map((data) => new Course(data));
  }

  // Método para serializar de vuelta a JSON si es necesario
  toJSON(): CourseData {
    return {
      id: this.id,
      name: this.name,
      description: this.description,
      created_at: this.createdAt.toISOString(),
      course_settings: [
        {
          id: this.settings.id,
          badge: this.settings.badge,
          tags: this.settings.tags,
          price: this.settings.price,
          visible: this.settings.visible,
          slug_url: this.settings.slugUrl,
          start_at: this.settings.startAt.toISOString(),
          course_id: this.settings.courseId,
          created_at: this.settings.createdAt.toISOString(),
        },
      ],
    };
  }
}
