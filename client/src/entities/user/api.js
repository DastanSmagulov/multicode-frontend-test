class UserApiMock {
  constructor() {
    // Имитация базы данных (в памяти)
    this.database = [
      {
        id: "1",
        fullName: "Иванов Иван Иванович",
        email: "ivanov@example.com",
        phone: "+77001234567",
      },
      {
        id: "2",
        fullName: "Петров Петр Петрович",
        email: "petrov@example.com",
        phone: "+77007654321",
      },
      {
        id: "3",
        fullName: "Сидорова Анна Сергеевна",
        email: "sidorova@example.com",
        phone: "+77009876543",
      },
      {
        id: "4",
        fullName: "Кузнецов Алексей Михайлович",
        email: "kuznetsov@example.com",
        phone: "+77005551234",
      },
    ];

    // Имитация сетевых задержек (ms)
    this.delays = {
      read: 400,
      create: 600,
      update: 500,
      delete: 400,
    };
  }

  // Имитация сетевой задержки
  async simulateNetworkDelay(operationType) {
    const delay = this.delays[operationType] || 300;
    return new Promise((resolve) => setTimeout(resolve, delay));
  }

  // Имитация случайных ошибок сети (10% вероятность)
  shouldSimulateError() {
    return Math.random() < 0.05; // 5% вероятность ошибки
  }

  // GET /api/users - получить всех пользователей
  async getUsers() {
    console.log("API: GET /users");
    await this.simulateNetworkDelay("read");

    if (this.shouldSimulateError()) {
      throw new Error("Ошибка сети: не удалось загрузить пользователей");
    }

    return [...this.database];
  }

  // GET /api/users/:id - получить пользователя по ID
  async getUserById(id) {
    console.log(`API: GET /users/${id}`);
    await this.simulateNetworkDelay("read");

    const user = this.database.find((u) => u.id === id);
    if (!user) {
      throw new Error("Пользователь не найден");
    }

    return { ...user };
  }

  // POST /api/users - создать нового пользователя
  async createUser(userData) {
    console.log("API: POST /users", userData);
    await this.simulateNetworkDelay("create");

    // Валидация: проверка дубликата email
    if (this.database.some((u) => u.email === userData.email)) {
      throw new Error("Пользователь с таким email уже существует");
    }

    const newUser = {
      ...userData,
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    };

    this.database.push(newUser);
    console.log("API: User created successfully", newUser);

    return { ...newUser };
  }

  // PUT /api/users/:id - обновить пользователя
  async updateUser(id, userData) {
    console.log(`API: PUT /users/${id}`, userData);
    await this.simulateNetworkDelay("update");

    const index = this.database.findIndex((u) => u.id === id);
    if (index === -1) {
      throw new Error("Пользователь не найден");
    }

    // Проверка дубликата email (кроме текущего пользователя)
    if (
      userData.email &&
      this.database.some((u) => u.email === userData.email && u.id !== id)
    ) {
      throw new Error("Пользователь с таким email уже существует");
    }

    // Обновление данных
    this.database[index] = {
      ...this.database[index],
      ...userData,
      id, // ID не должен изменяться
    };

    console.log("API: User updated successfully", this.database[index]);
    return { ...this.database[index] };
  }

  // DELETE /api/users/:id - удалить пользователя
  async deleteUser(id) {
    console.log(`API: DELETE /users/${id}`);
    await this.simulateNetworkDelay("delete");

    const index = this.database.findIndex((u) => u.id === id);
    if (index === -1) {
      throw new Error("Пользователь не найден");
    }

    this.database.splice(index, 1);
    console.log("API: User deleted successfully");

    return { success: true, id };
  }

  // Утилита для получения статистики
  getStats() {
    return {
      totalUsers: this.database.length,
      database: [...this.database],
    };
  }
}

// Создаем единственный экземпляр API
export const userApi = new UserApiMock();
