# الحقيبة الدراسية الشاملة (6×1) — المرجع النصي الكامل

يجمع هذا الملف المحتوى الكامل والمفصّل للمواد الست في ملف نصي واحد (Markdown):
1. **البرمجة الشيئية (Java):** الفصول 1 إلى 7 كاملة.
2. **هياكل البيانات (C++):** المحاضرات 1 إلى 10 كاملة.
3. **نظم التشغيل (Linux):** الوحدات 1 إلى 11 كاملة.
4. **المعالجات الدقيقة ولغة التجميع (8086):** الفصول 4 إلى 9 فقط (بدون 1–3).
5. **الجبر الخطي:** الأجزاء الـ 14 المقررة فقط (`1.1, 1.2, 2.1, 2.2, 2.3, 3.1, 3.2, 3.3, 3.4, 4.1, 4.4, 5.1, 7.1, 7.2`).
6. **الإحصاء والاحتمالات:** الفصول 1، 2، 3، 4، 5، 6، 8، 9، 10 كاملة.


---

# ملخص البرمجة الشيئية الكامل (Object-Oriented Programming - Java)
**المقرر:** 501323-3 | **اللغة:** Java | **المرجع:** كامل الفصول (1 إلى 7)

## الفصل الأول: مقدمة في البرمجة الشيئية ولغة جافا (Introduction to OOP & Java)

### 1. أساسيات ومفاهيم البرمجة الشيئية (OOP Pillars)
تعتمد البرمجة الشيئية على تمثيل العالم الحقيقي ككائنات (**Objects**) تتفاعل مع بعضها عبر الرسائل (**Messages**):
- **الكائن (Object):** كيان برمجي يمثل شيئاً من الواقع، ويمتلك:
  - **الحالة (State / Attributes / Instance Variables):** البيانات أو الخصائص التي يمتلكها الكائن.
  - **السلوك (Behavior / Methods):** العمليات أو الأفعال التي يمكن للكائن تنفيذها.
- **الفئة / الصنف (Class):** القالب أو المخطط (**Blueprint**) الذي تُنشأ منه الكائنات (**Instantiation**).
- **التغليف وإخفاء البيانات (Encapsulation & Data Hiding):** تجميع البيانات والدوال معاً داخل الكائن وإخفاء التفاصيل الداخلية عن الخارج (عبر `private`) مع إتاحة واجهة عامة للتعامل معها (`public`).
- **التجريد (Abstraction):** إظهار الخصائص والسلوكيات الأساسية وإخفاء تفاصيل التنفيذ المعقدة.
- **الوراثة (Inheritance):** إنشاء فئة جديدة ترث خصائص ودوال فئة موجودة مسبقاً لإعادة استخدام الكود وتقليل التكرار.
- **تعدد الأشكال (Polymorphism):** قدرة الكائن أو الدالة على اتخاذ أشكال متعددة والعمل بشكل عام (**Program in the general**).

### 2. لغة جافا وبيئة التنفيذ
- طورتها شركة **Sun Microsystems**، وتعمل بمبدأ اكتب مرة وشغّل في كل مكان عبر **JVM (Java Virtual Machine)**.
- **المترجم (Compiler - `javac`) مقابل المفسر (Interpreter):** المترجم يحوّل الكود المصدري كاملاً إلى **Bytecode** (`.class`)، بينما تنفذ JVM الـ Bytecode سطراً بسطر مع **JIT (Just-In-Time Compiler)** لتحسين الأداء.
- **المراحل الخمس لبرنامج جافا:**
  1. **Edit:** كتابة الكود وحفظه بصيغة `.java` (في بيئات مثل NetBeans, Eclipse, IntelliJ).
  2. **Compile:** تحويله إلى Bytecode عبر `javac`.
  3. **Load:** تحميل ملف `.class` إلى الذاكرة الرئيسية.
  4. **Verify:** التحقق من أمان وصحة الـ Bytecode.
  5. **Execute:** التنفيذ عبر JVM.

### 3. أنواع الأخطاء البرمجية (Errors)
| النوع | التوقيت | الوصف والمثال |
| :--- | :--- | :--- |
| **Syntax Errors** | وقت الترجمة (Compile-time) | مخالفة قواعد اللغة مثل نسيان `;` أو خطأ إملائي في كلمة محجوزة |
| **Runtime Errors** | وقت التشغيل (Execution) | توقف البرنامج فجأة مثل القسمة على صفر |
| **Logic Errors** | وقت التشغيل | يعمل البرنامج دون توقف لكنه يعطي نتائج خاطئة |

### 4. مخطط الفئة (UML Class Diagram)
يُقسّم المخطط إلى 3 أقسام رأسية: (1) اسم الفئة، (2) المتغيرات (Attributes)، (3) الدوال (Methods):
- `-` تعني `private` (خاص).
- `+` تعني `public` (عام).
- `#` تعني `protected` (محمي).

---

## الفصل الثاني: أساسيات برامج جافا (Introduction to Java Applications)

### 1. هيكل برنامج جافا الأساسي
```java
import java.util.Scanner; // استيراد مكتبة الإدخال

public class Welcome {
    // نقطة بداية تنفيذ البرنامج
    public static void main(String[] args) {
        System.out.println("Welcome to Java!");
    }
}
```
- **التعليقات (Comments):** سطر واحد `//` أو متعدد الأسطر `/* ... */`.
- **المعرفات وحساسية الأحرف (Identifiers & Case Sensitivity):** يجب أن تبدأ بحرف أو `_` أو `$` ولا تحتوي مسافات، وجافا حساسة لحالة الأحرف (`Welcome` تختلف عن `welcome`).

### 2. الإخراج والإدخال (Output & Input)
- **دوال الطباعة:**
  - `System.out.print(...)`: يطبع دون الانتقال لسطر جديد.
  - `System.out.println(...)`: يطبع وينتقل لسطر جديد.
  - `System.out.printf(...)`: طباعة منسقة باستخدام محددات: `%s` للنصوص، `%d` للأعداد الصحيحة، `%.2f` للأعداد العشرية بمنزلتين.
- **رموز الهروب (Escape Sequences):** `\n` سطر جديد، `\t` مسافة جدولة، `\r` إرجاع المؤشر، `\\` شرطة مائلة، `\"` علامة تنصيص مزدوجة.
- **الإدخال عبر `Scanner`:**
  ```java
  Scanner input = new Scanner(System.in);
  int num = input.nextInt();       // قراءة عدد صحيح
  double dec = input.nextDouble(); // قراءة عدد عشري
  String word = input.next();      // قراءة كلمة واحدة
  String line = input.nextLine();  // قراءة سطر نصي كامل
  ```

### 3. المتغيرات والعمليات الشرطية
- **عوامل المساواة والمقارنة:** `==`, `!=`, `>`, `<`, `>=`, `<=`.
- **جملة الشرط `if`:** لا تضع فاصلة منقوطة `;` بعد `if (condition)` وإلا سينتهي الشرط فوراً وتُنفذ الجملة التي تليه دائماً.

---

## الفصل الثالث: الفئات والكائنات والدوال (Classes, Objects, Methods & Constructors)

### 1. تعريف الفئة وإنشاء الكائنات (`GradeBook` & `GradeBookTest`)
- الفئة القابلة لإعادة الاستخدام لا تحتوي `main`؛ بل يتم اختبارها من فئة تشغيل (**Driver Class**) مثل `GradeBookTest`:
  ```java
  public class GradeBook {
      private String courseName; // متغير كائن مخفي

      public GradeBook(String name) { // الباني
          courseName = name;
      }
      public void setCourseName(String name) {
          courseName = name;
      }
      public String getCourseName() {
          return courseName;
      }
      public void displayMessage() {
          System.out.printf("Welcome to %s!\n", getCourseName());
      }
  }
  ```
- **المعاملات (Parameters) والوسائط (Arguments):** المعامل يُعرّف في رأس الدالة، والوسيط هو القيمة الفعلية الممررة عند الاستدعاء.
- الحزمة `java.lang` تُستورد تلقائياً (ضمنياً) في كل برنامج جافا (مثل `String` و `System` و `Math`).

### 2. متغيرات الكائن والقيم الافتراضية
- القيم الافتراضية لمتغيرات الفئة (Instance Variables): `0` للأعداد، `false` للمنطقي، `null` للأنواع المرجعية مثل `String`. (المتغيرات المحلية داخل الدوال **ليس** لها قيم افتراضية).

### 3. أنواع البيانات (Primitive vs Reference Types)
| الفئة | الأنواع | الخصائص |
| :--- | :--- | :--- |
| **Primitive** | `boolean, byte, char, short, int, long, float, double` | تخزن القيمة مباشرة؛ `float` دقة ~7 أرقام، `double` دقة ~15 رقم |
| **Reference** | `String`, الكائنات، المصفوفات | تخزن عنوان الكائن في الذاكرة (مرجع) |

### 4. البواني (Constructors) والتحقق من البيانات (`Account`)
- دالة خاصة تُستدعى تلقائياً عند إنشاء الكائن بـ `new`، لها **نفس اسم الفئة** و**بدون نوع إرجاع** (ولا حتى `void`).
- إذا لم تكتب أي باني، توفر جافا **Default Constructor** بدون معاملات؛ وإذا كتبت بانياً واحداً، يختفي الافتراضي.
  ```java
  public class Account {
      private double balance;
      public Account(double initialBalance) {
          if (initialBalance > 0.0)
              balance = initialBalance;
      }
      public void credit(double amount) {
          balance = balance + amount;
      }
      public double getBalance() {
          return balance;
      }
  }
  ```

### 5. باني النسخ (Copy Constructor) والنسخ العميق (Deep Copy)
- ينشئ كائناً جديداً كنسخة مستقلة عن كائن آخر:
  ```java
  public Student(Student other) {
      this.name = other.name;
      this.id = other.id;
  }
  ```
- **النسخ السطحي (Shallow Copy):** نسخ المرجع فقط (`this.dob = other.dob;`) فيشترك الكائنان في نفس الكائن الفرعي.
- **النسخ العميق (Deep Copy):** إنشاء كائن جديد مستقل تماماً (`this.dob = new Date(other.dob);`).

### 6. الدالتان `toString()` و `equals()`
- `public String toString()`: ترجع تمثيلاً نصياً للكائن وتُستدعى تلقائياً عند طباعة الكائن أو دمجه بنص.
- `public boolean equals(Object obj)`: تقارن محتوى كائنين (على عكس `==` التي تقارن العناوين المرجعية).

---

## الفصل الرابع: `this` والتركيب (Composition)

### 1. الكلمة المفتاحية `this` وتسلسل البواني (`Time1`)
- تشير `this` إلى الكائن الحالي للتمييز بين متغير الكائن والمعامل (`this.hour = hour;`).
- **تسلسل البواني (Constructor Chaining):** استدعاء باني من داخل باني آخر في نفس الفئة عبر `this(...)`، ويجب أن يكون في **أول سطر** داخل الباني:
  ```java
  public class Time1 {
      private int hour, minute, second;
      public Time1() { this(0, 0, 0); }
      public Time1(int h) { this(h, 0, 0); }
      public Time1(int h, int m, int s) { setTime(h, m, s); }
      public Time1(Time1 t) { this(t.hour, t.minute, t.second); }
  }
  ```

### 2. التركيب (Composition - "Has-a" Relationship)
- يعني أن فئة تحتوي على مرجع لكائن من فئة أخرى كأحد متغيراتها (مثل: `Student` لديه `Date dob`، أو `Employee` لديه `birthDate` و `hireDate`).
- يجب استخدام **النسخ العميق (Deep Copy)** عند تمرير أو إرجاع الكائنات المركبة لمنع كسر التغليف:
  ```java
  public class Employee {
      private String firstName, lastName;
      private Date birthDate, hireDate;
      public Employee(String first, String last, Date dateOfBirth, Date dateOfHire) {
          firstName = first;
          lastName = last;
          birthDate = new Date(dateOfBirth); // Deep Copy
          hireDate = new Date(dateOfHire);   // Deep Copy
      }
  }
  ```

---

## الفصل الخامس: الأعضاء الساكنة والحزم والاستثناءات (static, Packages, GC, Exceptions)

### 1. الأعضاء الساكنة (`static`) والاستيراد الساكن
- **متغير `static` (Class Variable):** نسخة واحدة مشتركة بين جميع كائنات الفئة (مثل عداد الموظفين `private static int count = 0;`).
- **دالة `static`:** تُستدعى باسم الفئة مباشرة دون إنشاء كائن (مثل `Math.pow(2, 3)` و `Math.PI`).
- **قيد مهم:** الدالة الساكنة لا يمكنها الوصول مباشرة إلى متغيرات أو دوال غير ساكنة ولا استخدام `this`.
- **الاستيراد الساكن (`static import`):** مثل `import static java.lang.Math.*;` لاستخدام `sqrt()` و `PI` مباشرة دون كتابة `Math.`.

### 2. جمع القمامة (Garbage Collection)
- عندما لا يشير أي مرجع إلى كائن في الذاكرة (مثل `e1 = null;`) يصبح الكائن مؤهلاً للحذف تلقائياً بواسطة جامع القمامة في JVM.

### 3. الحزم ومحددات الوصول (Packages & Access Modifiers)
- تعريف الحزمة في أول سطر من الملف: `package arithmetic;`، والاستيراد `import arithmetic.BinaryOperation;`.

| المحدد (Modifier) | نفس الفئة | نفس الحزمة | فئة فرعية بحزمة أخرى | أي فئة أخرى |
| :--- | :---: | :---: | :---: | :---: |
| `public` | نعم | نعم | نعم | نعم |
| `protected` | نعم | نعم | نعم | لا |
| Default (بدون محدد) | نعم | نعم | لا | لا |
| `private` | نعم | لا | لا | لا |

### 4. معالجة الاستثناءات (Exception Handling Overview)
```java
if (hour < 0 || hour >= 24) {
    throw new IllegalArgumentException("hour must be 0-23");
}
// في كود الاستدعاء:
try {
    time.setTime(99, 0, 0);
} catch (IllegalArgumentException e) {
    System.out.printf("Exception: %s\n", e.getMessage());
}
```

---

## الفصل السادس: الوراثة (Inheritance)

### 1. مبدأ الوراثة وإزالة التكرار
- تمثل علاقة **"is-a"** (مثل: `BasePlusCommissionEmployee` يرث `CommissionEmployee`، وتسلسل `CommunityMember` و `Shape`).
- تستخدم الكلمة المفتاحية `extends`:
  ```java
  public class BasePlusCommissionEmployee extends CommissionEmployee {
      private double baseSalary;
      public BasePlusCommissionEmployee(String first, String last, String ssn,
                                        double sales, double rate, double salary) {
          super(first, last, ssn, sales, rate); // استدعاء باني الأب أولاً
          setBaseSalary(salary);
      }
      @Override
      public double earnings() {
          return getBaseSalary() + super.earnings(); // إعادة استخدام دالة الأب
      }
      @Override
      public String toString() {
          return String.format("%s %s; %s: %.2f", "base-salaried",
              super.toString(), "base salary", getBaseSalary());
      }
  }
  ```

### 2. قواعد مهمة في الوراثة
- **البواني لا تُورّث:** يجب استدعاء `super(...)` كأول جملة في باني الفئة الابن.
- الأعضاء `private` في الأب لا يُوصل إليها مباشرة من الابن، بل عبر دوال `get`/`set` العامة (أو تُعرّف `protected`).

---

## الفصل السابع: تعدد الأشكال والفئات المجردة (Polymorphism, Abstract & final)

### 1. الفئات والدوال المجردة (`abstract`)
- **الفئة المجردة (Abstract Class):** فئة عامة لا يمكن إنشاء كائنات منها بـ `new` (مثل `Employee` أو `Quadrilateral`)، وتُستخدم كفئة أب.
- **الدالة المجردة (Abstract Method):** دالة بدون جسم برمجي `public abstract double earnings();`.
- أي فئة ترث فئة مجردة يجب أن تنفذ جميع دوالها المجردة، وإلا وجب تعريفها هي أيضاً كـ `abstract`.
- البواني والدوال الـ `static` لا يمكن أن تكون `abstract`.

### 2. تعدد الأشكال (Polymorphism Case Study - `PayrollSystemTest`)
- التسلسل الهرمي: `Employee` (مجردة) $\leftarrow$ `SalariedEmployee`, `HourlyEmployee`, `CommissionEmployee` $\leftarrow$ `BasePlusCommissionEmployee`.
- يمكن وضع جميع الكائنات في مصفوفة واحدة `Employee[] employees = new Employee[4];` واستدعاء `currentEmployee.earnings()` فيتم تنفيذ النسخة المناسبة وقت التشغيل (**Dynamic Binding**).
- **التحقق من النوع والتحويل (Downcasting):**
  ```java
  if (currentEmployee instanceof BasePlusCommissionEmployee) {
      BasePlusCommissionEmployee emp = (BasePlusCommissionEmployee) currentEmployee;
      emp.setBaseSalary(1.10 * emp.getBaseSalary());
  }
  System.out.println(currentEmployee.getClass().getName()); // اسم الفئة الفعلي
  ```

### 3. الكلمة المفتاحية `final`
- **متغير `final`:** ثابت لا تتغير قيمته بعد التهيئة.
- **دالة `final`:** لا يمكن إعادة تعريفها (**Override**) في الفئات الفرعية، ويتم ربطها وقت الترجمة (**Static Binding**). الدوال `private` و `static` تكون `final` ضمنياً.
- **فئة `final`:** لا يمكن وراثتها إطلاقاً (مثل `String` في جافا).

---

# ملخص هياكل البيانات الكامل (Data Structures - C++)
**المقرر:** 501324-3 | **اللغة:** C++ | **المرجع:** كامل المحاضرات (1 إلى 10)

## المحاضرة 1: مقدمة في هياكل البيانات والمصفوفات (Introduction & Arrays)

### 1. تصنيف هياكل البيانات والعمليات
- **هياكل خطية (Linear):** العناصر مرتبة بشكل متسلسل؛ تشمل: المصفوفات (**Arrays**)، القوائم المرتبطة (**Linked Lists**)، المكدسات (**Stacks - LIFO**)، الطوابير (**Queues - FIFO**).
- **هياكل غير خطية (Non-linear):** العناصر مرتبة هرمياً أو شبكياً؛ تشمل: الأشجار (**Trees**)، الأكوام (**Heaps**)، جداول التجزئة (**Hash Tables**)، الرسوم البيانية (**Graphs**).
- **نوع البيانات المجرد (ADT - Abstract Data Type):** نموذج رياضي/منطقي يحدد البيانات والعمليات المسموحة عليها دون الدخول في تفاصيل التنفيذ البرمجي.
- **العمليات الأساسية على هياكل البيانات:** التصفح (**Navigating**)، البحث (**Searching**)، الإدراج (**Insertion**)، الحذف (**Deletion**)، الفرز (**Sorting**).

### 2. مراجعة المصفوفات (Arrays Revision)
- تخزن عناصر من نفس النوع في مواقع متجاورة بالذاكرة (**Contiguous Memory**).
- حجم الذاكرة المحجوزة = `sizeof(type) * size` (مثلاً مصفوفة `int a[10]` بحجم `4 * 10 = 40` بايت).
- تعريف حجم ثابت: `const int SIZE = 5; int arr[SIZE];`.
- المصفوفات النصية (**C-strings**) هي مصفوفات `char` تنتهي دائماً بمحرف النهاية `'\0'`.
- **المصفوفات ثنائية الأبعاد (2D Arrays):** `int grades[ROWS][COLS];` للوصول للعنصر `a[i][j]` (حيث `i` رقم الصف و `j` رقم العمود).

---

## المحاضرة 2: المؤشرات (Pointers)

### 1. المفاهيم والعمليات الأساسية
- **المؤشر (Pointer):** متغير يخزن عنوان ذاكرة متغير آخر: `int *ptr = &x;`.
- **عامل العنوان (`&`):** يُرجع عنوان المتغير في الذاكرة.
- **عامل فك الإشارة (`*` - Dereferencing):** يُرجع أو يعدل القيمة المخزنة في العنوان الذي يشير إليه المؤشر (`*ptr = 20;`).
- **المؤشر المزدوج (Double Pointer):** مؤشر يخزن عنوان مؤشر آخر (`int **q = &ptr;`).
- **تمرير المؤشرات للدوال (Pass by Pointer):**
  ```cpp
  void swap(int *a, int *b) {
      int temp = *a;
      *a = *b;
      *b = temp;
  }
  // الاستدعاء: swap(&x, &y);
  ```

### 2. المؤشرات والمصفوفات والذاكرة الديناميكية
- **اسم المصفوفة** هو مؤشر ثابت يشير إلى أول عنصر (`a == &a[0]` و `*a == a[0]`).
- **حساب المؤشرات (Pointer Arithmetic):** `ptr++` ينقل المؤشر بمقدار `sizeof(type)` بايت، و `*(a + i)` يكافئ `a[i]`.
- **الذاكرة الديناميكية (Dynamic Memory):**
  ```cpp
  int *p = new int(5);       // حجز متغير واحد
  int *arr = new int[n];     // حجز مصفوفة ديناميكية
  delete p;                  // تحرير متغير
  delete[] arr;              // تحرير مصفوفة
  p = nullptr;               // منع المؤشر المعلق (Dangling Pointer)
  ```

---

## المحاضرة 3: التراكيب (Structures - `struct`)

- تجميع متغيرات من أنواع مختلفة تحت اسم واحد:
  ```cpp
  struct Date {
      int day, month, year;
  };
  struct Employee {
      int id;
      string name;
      Date doj; // تركيب متداخل (Nested Structure)
  };
  ```
- **الوصول للأعضاء:**
  - عبر متغير عادي: عامل النقطة `.` (مثل `emp1.id` أو `emp1.doj.year`).
  - عبر مؤشر للتركيب: عامل السهم `->` (مثل `sptr->id` وهو يكافئ `(*sptr).id`).
- **قواعد مهمة:** يمكن إسناد تركيب لآخر من نفس النوع (`S2 = S1;`)، ويمكن إنشاء مصفوفة من التراكيب (`Employee staff[50];`)، ولا يمكن تطبيق `+` أو `-` أو `==` مباشرة على التراكيب. تمرر للدوال بالقيمة أو بالمرجع (`const Employee &e`).

---

## المحاضرة 4: القوائم المرتبطة (Linked Lists)

### 1. مقارنة بين المصفوفات والقوائم المرتبطة
| المعيار | المصفوفة (Array) | القائمة المرتبطة (Linked List) |
| :--- | :--- | :--- |
| الحجم | ثابت (Static) | ديناميكي يتغير وقت التشغيل |
| الذاكرة | متجاورة (Contiguous) | مبعثرة مرتبطة بمؤشرات |
| الوصول لعنصر | عشوائي $O(1)$ | تسلسلي $O(n)$ |
| الإدراج والحذف | مكلف $O(n)$ (يتطلب إزاحة) | سريع $O(1)$ عند معرفة الموقع |
| استهلاك الذاكرة | للبيانات فقط | مساحة إضافية للمؤشرات (`next` / `prev`) |

### 2. الأنواع والعمليات الكاملة (Singly & Doubly Linked Lists)
- **أنواع القوائم:** أحادية (**Singly**)، دائرية (**Circular** حيث آخر عقدة تشير إلى `head` وشرط التوقف `curr != head`)، مزدوجة (**Doubly** بوجود `prev` و `next`)، ودائرية مزدوجة (**Circular Doubly**).
- **الكود الأساسي للقائمة الأحادية (C++):**
  ```cpp
  struct Node {
      int data;
      Node* next;
  };
  // الإضافة في النهاية (Append)
  void appendNode(Node*& head, int val) {
      Node* newNode = new Node{val, nullptr};
      if (!head) { head = newNode; return; }
      Node* curr = head;
      while (curr->next != nullptr) curr = curr->next;
      curr->next = newNode;
  }
  // الإدراج المرتب (Insert Sorted)
  void insertNode(Node*& head, int val) {
      Node* newNode = new Node{val, nullptr};
      if (!head || head->data >= val) {
          newNode->next = head;
          head = newNode;
          return;
      }
      Node* curr = head;
      while (curr->next && curr->next->data < val) curr = curr->next;
      newNode->next = curr->next;
      curr->next = newNode;
  }
  // الحذف (Delete Node)
  void deleteNode(Node*& head, int val) {
      if (!head) return;
      if (head->data == val) {
          Node* temp = head;
          head = head->next;
          delete temp;
          return;
      }
      Node* curr = head;
      while (curr->next && curr->next->data != val) curr = curr->next;
      if (curr->next) {
          Node* temp = curr->next;
          curr->next = temp->next;
          delete temp;
      }
  }
  ```

---

## المحاضرة 5 و 6: المكدسات والطوابير (Stacks & Queues)

### 1. المكدس (Stack ADT - LIFO / FILO)
- **العمليات:** `push(x)` للإضافة في القمة، `pop()` للحذف من القمة، `top()`/`peek()` لقراءة القمة، `isEmpty()`، `isFull()`، `size()`.
- **تنفيذ المكدس بالمصفوفة:** يبدأ `top = -1` (فارغ)، وعند الإضافة `arr[++top] = x`، وعند الحذف `return arr[top--]`.
- **تنفيذ المكدس بالقائمة المرتبطة:** الإضافة والحذف من `head` بتعقيد $O(1)$.
- **تطبيقات المكدس:**
  1. **عكس النصوص وفحص توازن الأقواس (Balanced Braces):** إدخال كل قوس مفتوح `(` `[` `{` وإخراجه عند قراءة القوس المغلق المطابق.
  2. **تحويل Infix إلى Postfix:**
     - أولوية العمليات (من الأعلى للأدنى): الأس `^` ثم السالب الأحادي `-` ثم `* / %` ثم `+ -`.
     - عند قراءة معامل يُطبع مباشرة؛ عند قراءة `(` يُدفع للمكدس؛ عند `)` يُفرّغ المكدس حتى `(`؛ عند عامل تُخرج العوامل ذات الأولوية الأعلى أو المساوية قبل دفعه.
  3. **تقييم تعبير Postfix:** عند قراءة رقم يُدفع للمكدس، وعند قراءة عامل يُسحب الرقمان الأعليان (الثاني ثم الأول) وتُحسب النتيجة وتُدفع.
  4. **البحث بالتراجع (Backtracking - مسارات الطيران SAAir)** وأبراج هانوي (**Towers of Hanoi**) بعدد خطوات $T(n) = 2^n - 1$.

### 2. الطابور (Queue ADT - FIFO)
- **العمليات:** `enqueue(x)` للإضافة من الخلف (`rear`)، `dequeue()` للحذف من الأمام (`front`)، `isEmpty()`، `isFull()`.
- **الطابور الدائري بالمصفوفة:** استخدام باقي القسمة `(rear + 1) % MAX_SIZE` لتفادي هدر المساحة الفارغة في الأمام.
- **التنفيذ بالقائمة المرتبطة:** مؤشران `front` و `rear` بحيث الإضافة عند `rear` والحذف من `front` كلاهما $O(1)$.

---

## المحاضرة 7: الأشجار وأكوام الأولوية (Trees, BST & Heaps)

### 1. الأشجار العامة والثنائية (Trees & Binary Trees)
- **المصطلحات:** الجذر (**Root**)، الورقة (**Leaf** - بدون أبناء)، العقدة الداخلية (**Internal Node**)، الأب (**Parent**)، الابن (**Child**)، المستوى (**Level**)، الارتفاع (**Height**).
- **طرق التصفح (Traversals):**
  - **Preorder:** جذر $\leftarrow$ يسار $\leftarrow$ يمين.
  - **Inorder:** يسار $\leftarrow$ جذر $\leftarrow$ يمين (تعطي عناصر شجرة البحث الثنائية **مرتبة تصاعدياً**).
  - **Postorder:** يسار $\leftarrow$ يمين $\leftarrow$ جذر (لحذف الشجرة وتقييم أشجار التعابير **Expression Trees**).
- **تمثيل الشجرة الثنائية الكاملة بمصفوفة (بدءاً من فهرس 1):**
  - الابن الأيسر للعقدة `k` = `2 * k`
  - الابن الأيمن للعقدة `k` = `2 * k + 1`
  - الأب للعقدة `k` = `k / 2`

### 2. شجرة البحث الثنائية (Binary Search Tree - BST)
- **القاعدة:** كل القيم في الفرع الأيسر **أصغر** من الجذر، وكل القيم في الفرع الأيمن **أكبر** من الجذر.
- **أنواعها:** منحطة/خطية (**Degenerate**) بتعقيد $O(n)$، كاملة (**Complete/Full**)، ومتوازنة (**Balanced**) بارتفاع $O(\log n)$ (متوازنة الارتفاع تحقق $|h(L) - h(R)| \le 1$).
- **الحذف في BST (3 حالات):**
  1. **ورقة (0 أبناء):** تُحذف مباشرة.
  2. **ابن واحد:** تُستبدل العقدة بابنها.
  3. **ابنان:** تُستبدل قيمتها بـ **أكبر قيمة في الفرع الأيسر** أو **أصغر قيمة في الفرع الأيمن** ثم تُحذف تلك العقدة.
- تشمل الأشجار غير الثنائية: أشجار **2/3** وأشجار **B-Trees**.

### 3. طوابير الأولوية والأكوام الثنائية (Priority Queues & Binary Heaps)
- **خصائص الكومة الثنائية:**
  1. **خاصية البنية (Structure Property):** شجرة ثنائية كاملة تُملأ من اليسار لليمين.
  2. **خاصية الترتيب (Order Property):** في **Min-Heap** الأب $\le$ الأبناء؛ وفي **Max-Heap** الأب $\ge$ الأبناء.
- **العمليات والتعقيد:**
  - `insert(x)`: إضافة في آخر موقع ثم الرفع للأعلى (**Percolate Up**) بتعقيد $O(\log n)$.
  - `deleteMin()`: أخذ الجذر، وضع آخر عنصر مكانه، ثم الإنزال للأسفل (**Percolate Down**) بتعقيد $O(\log n)$.
  - `buildHeap(A)` (طريقة فلويد **Floyd's Method**): بناء الكومة من مصفوفة عشوائية من الأسفل للأعلى بتعقيد $O(n)$.

---

## المحاضرة 8: خوارزميات البحث (Search Algorithms)

```cpp
// البحث الثنائي (Binary Search) - يشترط مصفوفة مرتبة
int binarySearch(int arr[], int size, int target) {
    int first = 0, last = size - 1;
    while (first <= last) {
        int mid = first + (last - first) / 2;
        if (arr[mid] == target) return mid;
        else if (arr[mid] < target) first = mid + 1;
        else last = mid - 1;
    }
    return -1;
}
```
| الخوارزمية | الشرط المسبق | أسوأ حالة | متى نفضلها؟ |
| :--- | :--- | :---: | :--- |
| **Linear Search** | لا يوجد | $O(n)$ | البيانات الصغيرة أو غير المرتبة |
| **Binary Search** | المصفوفة **مرتبة** | $O(\log_2 n)$ | البيانات الكبيرة المرتبة |

---

## المحاضرة 9: خوارزميات الفرز (Sorting Algorithms)

| الخوارزمية | أفضل حالة | المتوسط | أسوأ حالة | الآلية الأساسية |
| :--- | :---: | :---: | :---: | :--- |
| **Bubble Sort** | $O(n)$ | $O(n^2)$ | $O(n^2)$ | مقارنة وتبديل العناصر المتجاورة لدفع الأكبر للنهاية |
| **Selection Sort** | $O(n^2)$ | $O(n^2)$ | $O(n^2)$ | إيجاد أصغر عنصر وتبديله مع بداية الجزء غير المرتب |
| **Insertion Sort** | $O(n)$ | $O(n^2)$ | $O(n^2)$ | إدراج كل عنصر في موقعه الصحيح داخل الجزء المرتب |
| **Merge Sort** | $O(n \log n)$ | $O(n \log n)$ | $O(n \log n)$ | تقسيم للنصفين ثم دمج مرتب (فرق تسد، يحتاج ذاكرة $O(n)$) |
| **Quick Sort** | $O(n \log n)$ | $O(n \log n)$ | $O(n^2)$ | اختيار محور (**Pivot**) وتقسيم العناصر بمؤشري `i, j` في المكان |

---

## المحاضرة 10: تحليل الخوارزميات ورمز Big-O (Algorithm Analysis)

- **التعريف الرياضي:** $t_A(n) = O(g(n))$ إذا وجد ثابتان موجبان $c$ و $m$ بحيث $t_A(n) \le c \cdot g(n)$ لكل $n \ge m$.
- **قواعد تحليل الحلقات:**
  - حلقة واحدة إلى $n$: $O(n)$.
  - حلقتان متداخلتان إلى $n$: $O(n^2)$.
  - حلقة يتضاعف أو يتنصف فيها العداد: $O(\log n)$.
  - حلقات متتالية: نأخذ الأكبر بينها ($O(n) + O(n^2) = O(n^2)$).
- **ترتيب معدلات النمو (من الأسرع للأبطأ):**
  $$O(1) < O(\log n) < O(n) < O(n \log n) < O(n^2) < O(2^n)$$

---

# ملخص نظم التشغيل - لينكس (Operating Systems / Linux)

## المحاضرة 1: مقدمة في لينكس والمصادر المفتوحة (Introduction to Linux & Open Source)

- **ما هو لينكس (Linux)؟** نظام تشغيل مجاني ومفتوح المصدر (**Open Source**)، على عكس الأنظمة الاحتكارية (**Proprietary**) مثل Windows و macOS.
- **التاريخ باختصار:**
  - **Unix (1969):** طُوّر في مختبرات **Bell Labs** بواسطة **Ken Thompson** و **Dennis Ritchie** بلغة **C**.
  - **GNU Project (1985):** أسسه **Richard Stallman** لإنشاء نظام حر بالكامل وأطلق رخصة **GPL** ومؤسسة **FSF** ومحرر **Emacs**.
  - **Linux Kernel (1991):** كتب **Linus Torvalds** نواة لينكس ودمجها مع أدوات GNU.
- **فلسفة تصميم Unix/Linux:** البساطة والذكاء، تمرير المخرجات عبر الأنابيب (**Pipelining**)، تعدد المستخدمين والمهام (**Multi-user / Multitasking**)، **كل شيء يُعامل كملف (Everything is a file)**، الاستقرار والأمان وقابلية النقل.
- **أشهر التوزيعات (Distributions):** Red Hat, Fedora, Debian, Ubuntu, SUSE, FreeBSD.

---

## الوحدتان 2 و 3: أساسيات سطر الأوامر ونظام الملفات (Command Line & File System)

### 1. المستخدمون والصدفة (Users & Shells)
- `whoami` و `id`: معرفة اسم المستخدم ومعرّفاته (`root` هو المدير الأعلى).
- **الصدفة (Shell):** المترجم بين المستخدم والنواة مثل `sh`, `bash`, `zsh`, `ksh`, `csh`. عرض الصدفة الحالية: `echo $SHELL`، والصدفات المتاحة في `/etc/shells`.
- محث الأوامر ينتهي بـ `$` للمستخدم العادي و `#` للمستخدم `root`.
- صيغة الأمر: `command [options] [parameters]`، ويمكن فصل عدة أوامر بـ `;`.
- **أوامر معلومات أساسية:** `cal` (التقويم)، `date` (التاريخ)، `uname -a` (معلومات النظام)، `ps -A` (العمليات).
- **المساعدة:** `man command` (دليل الاستخدام من 9 أقسام)، `man -k keyword`، `command --help`.
- **اختصارات لوحة المفاتيح:** `Ctrl+a` لبداية السطر، `Ctrl+e` لنهاية السطر، `Ctrl+u` مسح السطر، `Ctrl+l` مسح الشاشة، `Ctrl+c` إيقاف الأمر، `Tab` للإكمال التلقائي، الأسهم للتنقل في السجل.

### 2. هيكل نظام الملفات (File System Hierarchy)
| المسار | الوظيفة |
| :--- | :--- |
| `/` | الجذر الرئيسي (Root Directory) |
| `/bin` | الأوامر والبرامج الأساسية للنظام |
| `/etc` | ملفات الإعدادات (Configuration Files) |
| `/home` | مجلدات المستخدمين الشخصية |
| `/root` | المجلد الشخصي للمدير `root` |
| `/tmp` | الملفات المؤقتة |
| `/usr` | برامج ومكتبات المستخدمين |
| `/var` | الملفات المتغيرة مثل السجلات (Logs) |
| `/dev` | ملفات الأجهزة (Devices) |
| `/proc` | ملفات افتراضية لمعلومات العمليات والنواة |

- **المسارات:**
  - **المطلق (Absolute Path):** يبدأ من الجذر `/` (مثل `/home/user/docs`).
  - **النسبي (Relative Path):** يبدأ من المجلد الحالي (`.` المجلد الحالي، `..` المجلد الأب، `~` المجلد الشخصي، `-` المجلد السابق).

### 3. أوامر إدارة الملفات والمجلدات
- **التنقل والعرض:** `pwd` (المسار الحالي)، `cd` (تغيير المجلد)، `ls` (`-a` المخفية، `-l` تفاصيل، `-h` أحجام مقروءة، `-i` رقم inode، `-R` تكراري).
- **الإنشاء والعرض:** `mkdir -p` (إنشاء مجلدات متداخلة)، `touch` (إنشاء ملف فارغ/تحديث وقته)، `cat` (عرض كامل)، `head`/`tail -f` (البداية/النهاية ومتابعة التحديث)، `more`/`less` (عرض بالصفحات)، `nano` (محرر نصي).
- **العد والفرز:** `wc` (`-l` أسطر، `-w` كلمات، `-c` بايتات)، `sort -n` (فرز رقمي).
- **النسخ والنقل والحذف:** `cp` (`-r` للمجلدات، `-i` للتأكيد)، `mv` (نقل أو إعادة تسمية)، `rm` (`-r` حذف مجلد، `-f` إجباري)، `rmdir` (حذف مجلد فارغ).
- **الروابط (Links):**
  - `ln file hardlink`: رابط صلب (يشير لنفس الـ inode).
  - `ln -s target symlink`: رابط رمزي (اختصار يشير للمسار).
- **الإدارة:** `sudo`, `su`, `adduser`, `apt-get`, `pip`.

---

## الوحدة 4: الأرشفة والضغط (Archiving & Compression)

- **`tar` (أرشفة الملفات):**
  - `-c` إنشاء أرشيف، `-x` فك الأرشيف، `-t` عرض المحتويات، `-f` تحديد اسم الملف، `-v` عرض التفاصيل.
  - الضغط مع `tar`: `-z` لصيغة `.tar.gz` (gzip)، `-j` لصيغة `.tar.bz2` (bzip2).
  - مثال: `tar -czvf archive.tar.gz folder/` ولفكه `tar -xzvf archive.tar.gz`.
- **`jar`:** أرشفة ملفات جافا (`.class`).
- **`gzip` / `gunzip`:** ضغط ملف واحد بامتداد `.gz` (`-9` أقصى ضغط، `zcat` لعرض المحتوى).
- **`bzip2` / `bunzip2`:** ضغط أقوى من gzip لكنه أبطأ (`.bz2`).
- **`zip` / `unzip`:** أرشفة وضغط متوافق مع أنظمة Windows.

---

## الوحدة 5: الصلاحيات والملكية (Permissions & Ownership)

### 1. فهم الصلاحيات
- **الفئات الثلاث:** `u` المالك (**User**)، `g` المجموعة (**Group**)، `o` الآخرون (**Others**)، `a` الجميع (**All**).
- **الصلاحيات الثلاث:** `r` قراءة (4)، `w` كتابة (2)، `x` تنفيذ (1).
  - على **المجلدات:** `r` عرض المحتويات، `w` إنشاء/حذف ملفات بداخله، `x` الدخول إليه بـ `cd`.
- **ترتيب الفحص:** يتحقق النظام من المالك أولاً، فإن لم يكن يمر للمجموعة، ثم للآخرين، ويتوقف عند أول تطابق.

### 2. تعديل الصلاحيات والملكية
- **الطريقة الرمزية (Symbolic):** `chmod u+x,go-w file.txt` أو `chmod a=r file.txt`.
- **الطريقة الرقمية (Octal):** جمع القيم `r=4, w=2, x=1`:
  - مثال: `chmod 755 script.sh` تعني للمالك `rwx` (7)، للمجموعة `r-x` (5)، وللآخرين `r-x` (5).
- **`umask`:** يحدد الصلاحيات المحذوفة عند إنشاء ملف/مجلد جديد (الأصل `666` للملفات و `777` للمجلدات؛ فإذا كان `umask 022` تكون الصلاحية `644` للملف و `755` للمجلد).
- **تغيير الملكية:** `chown user:group file` لتغيير المالك والمجموعة، و `chgrp group file` لتغيير المجموعة.

---

## الوحدة 7: إعادة توجيه الإدخال والإخراج والأنابيب (I/O Redirection & Pipes)

- **المجاري القياسية الثلاثة (File Descriptors):**
  - `0`: الإدخال القياسي (**`stdin`**)
  - `1`: الإخراج القياسي (**`stdout`**)
  - `2`: إخراج الأخطاء (**`stderr`**)
- **معاملات التوجيه:**
  - `< file`: قراءة الإدخال من ملف.
  - `> file`: توجيه الإخراج إلى ملف (مع مسح محتواه السابق).
  - `>> file`: إلحاق الإخراج بنهاية الملف.
  - `2> err.txt` أو `2>> err.txt`: توجيه الأخطاء لملف.
  - `cmd1 | cmd2`: **الأنبوب (Pipe)** يمرر `stdout` من الأمر الأول كـ `stdin` للأمر الثاني.
- **أدوات مساعدة مع الأنابيب:**
  - `tr`: استبدال أو حذف محارف (`tr 'a-z' 'A-Z'` أو `tr -d ' '`).
  - `tee file`: حفظ نسخة من المخرجات في ملف وتمريرها للأمر التالي في نفس الوقت.
  - `xargs`: تحويل المدخلات من `stdin` إلى وسائط للأمر التالي.

---

## الوحدة 8: ميزات صدفة Bash (Bash Shell Features)

- **المحارف البديلة (Wildcards):** `*` (أي عدد من المحارف)، `?` (محرف واحد)، `[xyz]` (أحد المحارف)، `[^xyz]` (غير هذه المحارف).
- **توسيع الأقواس (Brace Expansion):** `echo {A,B,C}` أو `mkdir day{1..5}`.
- **المتغيرات (Variables):** تعريف `name="Ali"`، قراءة `$name`، تصدير للعمليات الفرعية `export name`.
  - متغيرات مدمجة مهمة: `PATH`, `HOME`, `PS1`, `PS2`, `PPID`, `HISTSIZE`.
- **الحساب واستبدال الأوامر:**
  - العمليات الحسابية: `$(( 5 + 3 ))`.
  - استبدال الأوامر: `$(date)` أو `` `date` ``.
- **علامات الاقتباس (Quoting):**
  - `\`: يلغي معنى المحرف الذي يليه فقط.
  - `"..."`: يحمي المسافات لكنه يسمح بتفسير `$` و `$(...)`.
  - `'...'`: يبقي كل شيء حرفياً كما هو دون أي تفسير.
- **سجل الأوامر والاختصارات:** `history`، البحث في السجل بـ `Ctrl+R`، تعريف اختصار `alias ll='ls -la'`.
- **ملفات بدء التشغيل:** `/etc/profile` $\leftarrow$ `~/.bash_profile` $\leftarrow$ `~/.bashrc` (تُحمّل التغييرات فوراً عبر `source ~/.bashrc`)، وعند الخروج `~/.bash_logout`.

---

## الوحدة 9: البحث عن الملفات والمحتوى (Searching with `grep` & `find`)

### 1. البحث داخل الملفات (`grep`)
- الصيغة: `grep [options] pattern [files]`
- **أهم الخيارات:** `-i` (تجاهل حالة الأحرف)، `-v` (عكس النتيجة/الأسطر غير المطابقة)، `-c` (عدد الأسطر)، `-n` (أرقام الأسطر)، `-l` (أسماء الملفات فقط)، `-w` (كلمة كاملة)، `-r` (بحث متكرر في المجلدات)، `-o` (الجزء المطابق فقط).
- **التعابير النمطية (Regex):**
  - الأساسية: `^` بداية السطر، `$` نهاية السطر، `.` أي محرف، `*` تكرار 0 أو أكثر، `[]` نطاق، `\{n\}` تكرار محدد، `\< \>` حدود الكلمة.
  - الممتدة (`grep -E` / `egrep`): `+` (1 أو أكثر)، `?` (0 أو 1)، `|` (أو)، `()` (تجميع).
  - النص الحرفي (`grep -F` / `fgrep`): يبحث عن النص كما هو بدون تعابير نمطية.

### 2. البحث عن الملفات (`find`)
- الصيغة: `find [path] [criteria] [action]`
- أمثلة للمعايير: `-name "*.txt"`, `-iname` (بدون حساسية أحرف), `-type f` (ملف) أو `d` (مجلد) أو `l` (رابط), `-size +1M`, `-user ali`, `-mtime -7` (عُدّل آخر 7 أيام), `-maxdepth 2`.
- تنفيذ أمر على النتائج: `find . -name "*.log" -exec rm {} \;`.

---

## الوحدة 11: إدارة العمليات والمهام (Process & Job Control)

### 1. العمليات وحالاتها
- **البرنامج (Program):** ملف تنفيذي ساكن على القرص؛ **العملية (Process):** نسخة قيد التشغيل من البرنامج لها رقم معرّف **PID** ومعرّف أب **PPID**.
- **حالات العملية الخمس:** `R` (Running)، `S` (Sleeping)، `T` (Stopped)، `D` (Uninterruptible I/O Wait)، `Z` (Zombie - انتهت ولم يقرأ الأب حالتها).
- **أدوات الفحص:** `ps -ef`، `ps aux`، `top` / `htop`، `pidof name`، `pgrep name`.

### 2. الإشارات والتحكم في المهام والأولوية
- **أهم الإشارات (Signals):**
  - `1` (`SIGHUP`): إعادة تحميل الإعدادات.
  - `2` (`SIGINT` / `Ctrl+C`): مقاطعة وإيقاف.
  - `9` (`SIGKILL`): قتل إجباري فوري (لا يمكن تجاهله).
  - `15` (`SIGTERM`): إنهاء مهذب (الافتراضي لأمر `kill`).
- **القتل:** `kill -9 PID` أو `killall name` أو `pkill name`.
- **إدارة المهام (Job Control):**
  - تشغيل في الخلفية: `command &`.
  - تعليق مهمة حالية: `Ctrl+Z`.
  - عرض المهام: `jobs` (لكل مهمة Job ID مثل `[1]` ويُشار لها بـ `%1`).
  - متابعة في الخلفية/الأمامية: `bg %1` / `fg %1`.
- **الأولوية (Niceness):** تتراوح من `-20` (أعلى أولوية) إلى `+19` (أقل أولوية)، والافتراضي `0`.
  - تشغيل بأولوية محددة: `nice -n 10 command`.
  - تغيير أولوية عملية جارية: `renice -n 5 -p PID`.

---

# ملخص المعالجات الدقيقة ولغة التجميع الكامل (Microprocessors & Assembly - 8086)
**المقرر:** 501326-3 | **الشباتر المقررة:** الفصول 4، 5، 6، 7، 8، 9 فقط (تم حذف الفصول 1، 2، 3)

## الفصل الرابع: برمجة لغة التجميع (Assembly Language Programming)

### 1. التعليمات مقابل التوجيهات (Instructions vs Directives)
- **التعليمات (Instructions):** أوامر تُترجم إلى لغة آلة وينفذها المعالج وقت التشغيل (مثل `MOV`, `ADD`, `INT`).
- **التوجيهات (Directives / Pseudo-instructions):** أوامر للمُجمّع (**Assembler**) لتنظيم المقاطع وحجز الذاكرة ولا تُترجم لرمز آلة (مثل `.MODEL`, `.DATA`, `DB`, `EQU`, `ORG`).
- **حقول السطر البرمجي:** `[Label:]  Mnemonic  [Operands]  [; Comment]`.

### 2. نماذج الذاكرة وهيكل البرنامج الكامل
- **نماذج الذاكرة (`.MODEL`):** `TINY` (كود وبيانات في مقطع واحد $\le 64\text{KB}$)، `SMALL` (مقطع كود واحد وبيانات واحد)، `MEDIUM`, `COMPACT`, `LARGE`, `HUGE`.
- **مثال تطبيقي كامل (`PROG2-1`: جمع مصفوفة من 5 بايتات):**
  ```asm
  .MODEL SMALL
  .STACK 64
  .DATA
      DATA_IN DB 25H, 12H, 15H, 1FH, 2BH
      SUM     DB ?
  .CODE
  MAIN PROC FAR
      MOV AX, @DATA
      MOV DS, AX
      MOV CX, 05        ; عداد الحلقة
      MOV BX, OFFSET DATA_IN
      MOV AL, 00        ; تصفير المجموع
  AGAIN:
      ADD AL, [BX]
      INC BX
      DEC CX
      JNZ AGAIN
      MOV SUM, AL
      MOV AH, 4CH
      INT 21H
  MAIN ENDP
  END MAIN
  ```
  *(ملاحظة: في `PROG2-2` لجمع مصفوفة كلمات `DW` نستخدم `AX` للمجموع و `ADD BX, 2` للانتقال للكلمة التالية).*

### 3. تعريف البيانات والتوجيهات
| التوجيه | المعنى | الحجم | مثال |
| :--- | :--- | :--- | :--- |
| `DB` | Define Byte | 1 بايت | `VAL DB 10H` |
| `DW` | Define Word | 2 بايت | `NUM DW 1234H` |
| `DD` | Define Doubleword | 4 بايت | `BIG DD 12345678H` |
| `DQ` | Define Quadword | 8 بايت | `QVAL DQ ?` |
| `DT` | Define Tenbytes | 10 بايت (Packed BCD) | `BCD DT 1234567890` |
| `DUP` | تكرار القيمة | حسب النوع | `ARR DB 10 DUP(0)` |
| `ORG` | تحديد عنوان الإزاحة | — | `ORG 0010H` |
| `EQU` | ثابت رمزي (بدون ذاكرة) | — | `COUNT EQU 5` |

### 4. دورة التجميع والربط والتنفيذ (Assemble-Link-Execute)
1. **المصدر (`.asm`)** $\xrightarrow{\text{Assembler}}$ ملف كائني (`.obj`) + ملف قائمة (`.lst`).
2. **الربط (`.obj`)** $\xrightarrow{\text{Linker}}$ ملف تنفيذي (`.exe`) + خريطة الذاكرة (`.map`).
3. **التنفيذ:** يحمل نظام التشغيل (**OS Loader**) ملف `.exe` إلى الذاكرة وينفذه.

---

## الفصل الخامس: تعليمات التحكم في البرنامج (Program Control Instructions)

### 1. القفز غير المشروط (`JMP`)
- **Short Jump:** إزاحة 8 بت موقعة (`-128` إلى `+127` بايت)، حجم التعليمة **2 بايت**.
- **Near Jump:** إزاحة 16 بت موقعة ($\pm 32\text{KB}$) داخل نفس مقطع الكود (**Intrasegment**)، حجم التعليمة **3 بايت**.
- **Far Jump:** انتقال إلى مقطع كود آخر (**Intersegment**) يغيّر `CS` و `IP`، حجم التعليمة **5 بايت**.
- **القفز غير المباشر (Indirect Jump):** عبر مسجل أو ذاكرة مثل `JMP BX` أو `JMP [DI]`.

### 2. جدول تعليمات القفز المشروط الكامل (جميعها Short Jump: `-128` إلى `+127`)
| الفئة | التعليمة | البديل | المعنى | شرط الأعلام (Flags) |
| :--- | :--- | :--- | :--- | :--- |
| **غير موقع (Unsigned)** | `JA` | `JNBE` | أكبر من (Above) | $CF = 0$ و $ZF = 0$ |
| | `JAE` | `JNB` | أكبر من أو يساوي | $CF = 0$ |
| | `JB` | `JNAE` | أقل من (Below) | $CF = 1$ |
| | `JBE` | `JNA` | أقل من أو يساوي | $CF = 1$ أو $ZF = 1$ |
| **موقع (Signed)** | `JG` | `JNLE` | أكبر من (Greater) | $ZF = 0$ و $SF = OF$ |
| | `JGE` | `JNL` | أكبر من أو يساوي | $SF = OF$ |
| | `JL` | `JNGE` | أقل من (Less) | $SF \ne OF$ |
| | `JLE` | `JNG` | أقل من أو يساوي | $ZF = 1$ أو $SF \ne OF$ |
| **أعلام مفردة** | `JE` / `JZ` | — | يساوي / صفر | $ZF = 1$ |
| | `JNE` / `JNZ` | — | لا يساوي / غير صفر | $ZF = 0$ |
| | `JC` / `JNC` | — | حمل / لا حمل | $CF = 1$ / $CF = 0$ |
| | `JS` / `JNS` | — | سالب / موجب | $SF = 1$ / $SF = 0$ |
| | `JO` / `JNO` | — | تجاوز / لا تجاوز | $OF = 1$ / $OF = 0$ |
| | `JP` / `JNP` | `JPE` / `JPO` | زوجي / فردي التكافؤ | $PF = 1$ / $PF = 0$ |

---

## الفصل السادس: نقل البيانات وتعليمات المكدس (Data Movement & Stack Instructions)

### 1. نسخ المصفوفات باستخدام `MOV` و `LOOP`
- تعليمة `LOOP label` تنقص `CX` بمقدار 1، وإذا كان `CX != 0` تقفز إلى `label`.
- في نسخ مصفوفة بايتات نستخدم `INC SI` و `INC DI`؛ وفي مصفوفة كلمات `DW` نستخدم `ADD SI, 2` و `ADD DI, 2`.

### 2. المكدس (`PUSH` & `POP`) وحساب العناوين
- يعمل المكدس بمبدأ **LIFO** داخل مقطع المكدس **`SS:SP`**، وينمو للأسفل نحو العناوين الأصغر.
- **حجم المعامل دائماً 2 بايت (16 بت):**
  - عند تنفيذ `PUSH AX` (مثلاً `AX = 1234H` و `SP = 2000H`):
    1. ينقص `SP` بـ 2 ليصبح `1FFEH`.
    2. يُخزن البايت الأعلى `12H` في `SS:1FFFH` (`SP_old - 1`) والبايت الأدنى `34H` في `SS:1FFEH` (`SP_old - 2`).
  - عند تنفيذ `POP BX`: يُقرأ البايت الأدنى من `SP` والأعلى من `SP + 1` ثم يزيد `SP` بمقدار 2.
- **`PUSHA` / `POPA`:** دفع/سحب جميع المسجلات العامة بالترتيب: `AX, CX, DX, BX, SP, BP, SI, DI`.
- **`PUSHF` / `POPF`:** دفع/سحب مسجل الأعلام (**Flags**).
- **العنوان الفيزيائي للمكدس:** $\text{PA} = (SS \times 10\text{H}) + SP$، ونطاق المكدس من `SS:0000H` إلى `SS:FFFFH`.

---

## الفصل السابع: التعليمات الحسابية والمنطقية (Arithmetic & Logic Instructions)

### 1. الجمع والطرح
- **`ADD dest, src`** و **`ADC dest, src`** (`dest = dest + src + CF` لجمع الأرقام متعددة الكلمات).
- **`SUB dest, src`** و **`SBB dest, src`** (`dest = dest - src - CF` لطرح الأرقام متعددة الكلمات).
- **`INC op`** و **`DEC op`**: زيادة أو إنقاص بـ 1 (لا يؤثران على `CF`؛ مع الذاكرة يلزم `BYTE PTR` أو `WORD PTR`).

### 2. الضرب (`MUL` - غير موقع) والقسمة (`DIV` - غير موقع)
| العملية | الحالة | المعامل الأول (ضمني) | المعامل الثاني | الناتج (أو الخارج والباقي) |
| :--- | :--- | :--- | :--- | :--- |
| **`MUL`** | Byte $\times$ Byte | `AL` | `reg8 / mem8` | `AX` |
| | Word $\times$ Word | `AX` | `reg16 / mem16` | `DX:AX` |
| | Byte $\times$ Word | `AL` (`AH = 0`) | `reg16 / mem16` | `DX:AX` |
| **`DIV`** | Byte / Byte | `AX` (`AH = 0`) | `reg8 / mem8` | الخارج `AL`، الباقي `AH` |
| | Word / Word | `DX:AX` (`DX = 0`) | `reg16 / mem16` | الخارج `AX`، الباقي `DX` |
| | Word / Byte | `AX` | `reg8 / mem8` | الخارج `AL`، الباقي `AH` |
| | DWord / Word | `DX:AX` | `reg16 / mem16` | الخارج `AX`، الباقي `DX` |

### 3. التعليمات المنطقية والإزاحة والدوران والمقارنة
- **المنطقية (تُصفّر `CF` و `OF`):** `AND` (تصفير بتات محددة/Masking)، `OR` (تفعيل بتات إلى 1)، `XOR` (عكس بتات محددة أو `XOR AX, AX` لتصفير المسجل).
- **الإزاحة والدوران** *(العداد `1` أو `CL`)*:
  - `SHL`: إزاحة لليسار (0 إلى LSB، و MSB إلى `CF`).
  - `SHR`: إزاحة لليمين (0 إلى MSB، و LSB إلى `CF`).
  - `ROL` / `ROR`: دوران يرسل البت الخارج إلى `CF` وإلى الطرف الآخر.
  - `RCL` / `RCR`: دوران عبر علم الحمل `CF`.
- **المقارنة (`CMP dest, src`):** تحسب `dest - src` لتحديث الأعلام فقط دون تعديل المعاملين:
  - `dest > src` $\Rightarrow CF=0, ZF=0$
  - `dest = src` $\Rightarrow CF=0, ZF=1$
  - `dest < src` $\Rightarrow CF=1, ZF=0$
- **أمثلة شائعة:** إيجاد أعلى درجة في مصفوفة عبر `CMP` + `JAE`، وتحويل الحرف الصغير (`'a'..'z'`) إلى كبير بطرح `20H` أو `AND AL, 11011111B`.

---

## الفصل الثامن: العتاد ومخطط التوقيت (8086/8088 Hardware & Bus Timing)

- **المقارنة:** **8086** له ناقل بيانات 16 بت (`AD0–AD15`)، و **8088** له ناقل بيانات 8 بت (`AD0–AD7`). كلاهما بغلاف **40-pin DIP** وعنوان 20 بت (`A0–A19`، سعة عنونة $1\text{MB}$).
- **أوضاع التشغيل:** **Minimum Mode** (معالج واحد) و **Maximum Mode** (مع معالجات مساعدة).
- **الأطراف الرئيسية:**
  - `AD0–AD15` و `A19/S6–A16/S3`: أطراف مزدوجة الوظيفة (**Multiplexed**) تفصلها إشارة `ALE` في `T1`.
  - `RD`, `WR`: إشارات القراءة والكتابة (Active Low).
  - `READY`: لإدخال دورات انتظار (**Wait States**) عند التعامل مع ذاكرة بطيئة.
  - `IO/M`: في 8088 (`0` للذاكرة، `1` لـ I/O) وفي 8086 معكوسة `M/IO`.
- **دورة الناقل (4 نبضات ساعة `T1–T4`):** في `T1` العنوان + `ALE`، في `T2–T3` نقل البيانات (قراءة أو كتابة)، وفي `T4` إنهاء الدورة.

---

## الفصل التاسع: مقاطعات BIOS و DOS (BIOS & DOS Interrupts)

- تعليمة `INT xx` تشبه استدعاء **FAR**؛ تحفظ `Flags` و `CS:IP` في المكدس وتنفذ روتين المقاطعة.

### 1. مقاطعة الشاشة BIOS (`INT 10H`) — الشاشة 80 عمود × 25 صف (`00,00` إلى `24,79` / `18H,4FH`)
```asm
; مسح الشاشة (AH = 06H)
MOV AH, 06H
MOV AL, 00H    ; 00 لمسح كامل النافذة
MOV BH, 07H    ; خلفية سوداء وخط أبيض
MOV CX, 0000H  ; الزاوية العليا اليسرى (0, 0)
MOV DX, 184FH  ; الزاوية السفلى اليمنى (24, 79)
INT 10H

; تحريك المؤشر (AH = 02H)
MOV AH, 02H
MOV BH, 00H    ; رقم الصفحة
MOV DH, 12     ; الصف 12
MOV DL, 40     ; العمود 40
INT 10H
```

### 2. مقاطعة النظام DOS (`INT 21H`)
| قيمة `AH` | الوظيفة | المعاملات والنتيجة |
| :---: | :--- | :--- |
| `09H` | طباعة سلسلة نصية | `DS:DX` يشير للنص المنتهي بـ `'$'` |
| `02H` | طباعة حرف واحد | الحرف في `DL` |
| `01H` | قراءة حرف واحد مع عرضه | يُحفظ الحرف في `AL` |
| `0AH` | قراءة نص مخزن مؤقتاً (Buffered) | `DS:DX` يشير لمخزن: `[الحد الأقصى, الطول الفعلي, الحروف...]` |
| `4CH` | إنهاء البرنامج | العودة لنظام التشغيل |

---

# ملخص الجبر الخطي الكامل (Linear Algebra - Ron Larson 8th Ed.)
**المقرر:** 202262-3 | **الأجزاء المقررة فقط:** `1.1, 1.2, 2.1, 2.2, 2.3, 3.1, 3.2, 3.3, 3.4, 4.1, 4.4, 5.1, 7.1, 7.2`

## 1.1 مقدمة في أنظمة المعادلات الخطية (Introduction to Systems of Linear Equations)
- **المعادلة الخطية في $n$ متغيراً:** $a_1x_1 + a_2x_2 + \dots + a_nx_n = b$ حيث $a_i$ المعاملات و $b$ الحد الثابت (لا توجد أسس غير 1 ولا حاصل ضرب متغيرات ولا دوال مثلثية/لوغاريتمية للمتغيرات).
- **مجموعة الحل والتمثيل البارامتري:** عند وجود عدد لا نهائي من الحلول، يُعبّر عن المتغيرات الأساسية بدلالة **متغيرات حرة (Free Variables)** مثل $x_2 = t, \, x_1 = 2 - 3t$.
- **تصنيف الأنظمة الخطية:**
  - **متسق (Consistent):** له **حل وحيد** أو **عدد لا نهائي من الحلول**.
  - **غير متسق (Inconsistent):** **لا يوجد له حل** (يظهر صف مثل $0 = c$ حيث $c \ne 0$).
- **الصيغة الدرجية الصفية والتعويض الخلفي (Back-Substitution):** حل المعادلة الأخيرة أولاً ثم التعويض للأعلى.
- **العمليات الأولية على المعادلات (تنتج نظاماً مكافئاً):** (1) تبديل معادلتين، (2) ضرب معادلة في ثابت غير صفري، (3) إضافة مضاعف معادلة لأخرى.

---

## 1.2 الحذف الغاوسي وحذف غاوس-جوردان (Gaussian & Gauss-Jordan Elimination)
- **حجم المصفوفة:** $m \times n$ ($m$ صفوف، $n$ أعمدة). المصفوفة المربعة $n \times n$ لها قطر رئيسي (**Main Diagonal**) عناصره $a_{11}, a_{22}, \dots, a_{nn}$.
- **المصفوفة الموسعة (Augmented Matrix):** $[A \mid b]$ مقابل مصفوفة المعاملات $A$.
- **عمليات الصف الأولية (Elementary Row Operations):**
  1. تبديل صفين ($R_i \leftrightarrow R_j$).
  2. ضرب صف في ثابت غير صفري ($c R_i \to R_i$).
  3. إضافة مضاعف صف لآخر ($R_j + c R_i \to R_j$).
- **الفرق بين REF و RREF:**
  - **REF (Row-Echelon Form):** الصفوف الصفرية في الأسفل؛ أول عنصر غير صفري في كل صف غير صفري هو `1` (**Leading 1**)؛ في كل صفين متتاليين يقع الـ `1` الرائد في الصف الأسفل إلى يمين نظيره في الصف الأعلى. (تُستخدم مع التعويض الخلفي في **Gaussian Elimination**).
  - **RREF (Reduced Row-Echelon Form):** يحقق شروط REF، بالإضافة إلى أن كل عمود يحتوي على `1` رائد تكون باقي عناصره **أصفاراً** (تُستخدم في **Gauss-Jordan Elimination**).
- **الأنظمة المتجانسة (Homogeneous Systems):** $Ax = 0$. دائماً متسقة؛ إما أن لها **الحل التافه (Trivial Solution)** $x = 0$ فقط، أو عدد لا نهائي من الحلول (**Nontrivial**).
  - **نظرية 1.1 (عدد حلول النظام المتجانس):** أي نظام متجانس فيه عدد المعادلات أقل من عدد المتغيرات ($m < n$) له عدد لا نهائي من الحلول.

---

## 2.1 العمليات على المصفوفات (Operations with Matrices)
- **تساوي مصفوفتين:** لهما نفس الحجم والعناصر المتناظرة متساوية ($a_{ij} = b_{ij}$).
- **الجمع والطرح والضرب القياسي:** $(A \pm B)_{ij} = a_{ij} \pm b_{ij}$ (يشترط نفس الحجم)، و $(cA)_{ij} = c a_{ij}$.
- **ضرب المصفوفات:** إذا كان حجم $A$ هو $m \times n$ وحجم $B$ هو $n \times p$، فإن $AB$ معرف وحجمه $m \times p$ وعناصره:
  $$c_{ij} = \sum_{k=1}^{n} a_{ik} b_{kj}$$
- **تمثيل النظام الخطي بالمصفوفات:** $Ax = b$ حيث $Ax$ هو تركيب خطي من أعمدة $A$ بأوزان $x_1, \dots, x_n$.
- **المصفوفات المجزأة (Partitioned Matrices)** و**الأثر (Trace):** $\text{Tr}(A) = \sum_{i=1}^n a_{ii}$ للمصفوفة المربعة.

---

## 2.2 خصائص العمليات على المصفوفات (Properties of Matrix Operations)
- **نظرية 2.1 (خصائص الجمع والضرب القياسي):** التبديل والتجميع في الجمع، التوزيع، والمحايد الجمعي هو المصفوفة الصفرية $O_{mn}$.
- **نظرية 2.2 (خصائص ضرب المصفوفات):** تجميعي $A(BC) = (AB)C$ وتوزيعي، **لكنه ليس تبديلياً** ($AB \ne BA$ عموماً)، ولا تنطبق قاعدة الحذف عموماً ($AB = AC$ لا تعني $B = C$، و $AB = O$ لا تعني $A = O$ أو $B = O$).
- **نظرية 2.3 (مصفوفة الوحدة $I_n$):** $A I_n = I_m A = A$. القوى: $A^k = A \cdot A \dots A$ و $A^0 = I_n$.
- **نظرية 2.5 (عدد حلول النظام الخطي):** لأي نظام خطي $Ax = b$، إما: (1) لا يوجد حل، (2) حل وحيد، أو (3) عدد لا نهائي من الحلول.
- **نظرية 2.6 (خصائص المنقول $A^T$):**
  - $(A^T)^T = A$
  - $(A + B)^T = A^T + B^T$
  - $(cA)^T = cA^T$
  - **$(AB)^T = B^T A^T$**
- **المصفوفة المتماثلة (Symmetric):** $A^T = A$. **متخالفة التماثل (Skew-Symmetric):** $A^T = -A$. (ولأي مصفوفة $A$، فإن $AA^T$ و $A^TA$ متماثلتان دائماً).

---

## 2.3 معكوس المصفوفة (The Inverse of a Matrix)
- تكون $A$ ($n \times n$) **قابلة للعكس (Invertible / Nonsingular)** إذا وجدت $A^{-1}$ بحيث $AA^{-1} = A^{-1}A = I_n$، وإلا فهي **منفردة (Singular)**.
- **نظرية 2.7 (وحدانية المعكوس):** إذا كانت $A$ قابلة للعكس فمعكوسها وحيد.
- **طريقة غاوس-جوردان لإيجاد $A^{-1}$:** تحويل $[A \mid I_n] \longrightarrow [I_n \mid A^{-1}]$ (إذا ظهر صف أصفار في الطرف الأيسر فالمصفوفة منفردة).
- **معكوس مصفوفة $2 \times 2$:** إذا كان $A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$ و $ad - bc \ne 0$:
  $$A^{-1} = \frac{1}{ad - bc} \begin{bmatrix} d & -b \\ -c & a \end{bmatrix}$$
- **نظرية 2.8 (خصائص المعكوس):** $(A^{-1})^{-1} = A$، $(A^k)^{-1} = (A^{-1})^k$، $(cA)^{-1} = \frac{1}{c}A^{-1}$ ($c \ne 0$)، $(A^T)^{-1} = (A^{-1})^T$.
- **نظرية 2.9 (معكوس حاصل الضرب):** **$(AB)^{-1} = B^{-1}A^{-1}$**.
- **نظرية 2.10 (قاعدة الحذف):** إذا كانت $C$ قابلة للعكس فإن $AC = BC \implies A = B$ و $CA = CB \implies A = B$.
- **نظرية 2.11 (حل النظام بالمعكوس):** إذا كانت $A$ قابلة للعكس فإن $Ax = b$ له حل وحيد هو $x = A^{-1}b$.

---

## 3.1 محدد المصفوفة (The Determinant of a Matrix)
- **محدد $2 \times 2$:** $\det(A) = |A| = a_{11}a_{22} - a_{21}a_{12}$.
- **المحدد الأصغر ($M_{ij}$) والعامل المرافق ($C_{ij}$):** $M_{ij}$ هو محدد المصفوفة الناتجة بعد حذف الصف $i$ والعمود $j$، و:
  $$C_{ij} = (-1)^{i+j} M_{ij}$$
- **نظرية 3.1 (التوسيع بالعوامل المرافقة - Laplace Expansion):** لأي صف $i$ أو عمود $j$:
  $$\det(A) = \sum_{j=1}^n a_{ij} C_{ij} = \sum_{i=1}^n a_{ij} C_{ij}$$
  *(اختر دائماً الصف أو العمود الذي يحتوي أكبر عدد من الأصفار لتسهيل الحساب).*
- **القاعدة القطرية لمصفوفة $3 \times 3$:** تكرار العمودين الأول والثاني يمين المصفوفة، ثم جمع حواصل ضرب الأقطار الهابطة وطرح حواصل ضرب الأقطار الصاعدة.
- **نظرية 3.2 (محدد المصفوفة المثلثية):** محدد أي مصفوفة مثلثية عليا أو سفلى أو قطرية يساوي **حاصل ضرب عناصر قطرها الرئيسي**: $\det(A) = a_{11}a_{22}\cdots a_{nn}$.

---

## 3.2 المحددات والعمليات الأولية (Determinants and Elementary Operations)
- **نظرية 3.3 (تأثير عمليات الصف الأولية على المحدد):**
  1. تبديل صفين ($R_i \leftrightarrow R_j$): **يعكس إشارة المحدد** ($\det(B) = -\det(A)$).
  2. ضرب صف في ثابت غير صفري ($cR_i \to R_i$): **يضرب المحدد في $c$** ($\det(B) = c\det(A)$).
  3. إضافة مضاعف صف لصف آخر ($R_j + cR_i \to R_j$): **لا يغير المحدد** ($\det(B) = \det(A)$).
- **عمليات الأعمدة الأولية:** تنطبق نفس القواعد الثلاث تماماً على الأعمدة أيضاً!
- **استراتيجية حساب المحدد بتقليص الصفوف:** اختزل $A$ إلى مصفوفة مثلثية عليا $U$ مع تتبع التغيرات في الإشارة والثوابت، ثم اضرب عناصر القطر الرئيسي لـ $U$.
- **نظرية 3.4 (شروط انعدام المحدد):** يكون $\det(A) = 0$ إذا تحقق أي مما يلي:
  1. احتوت المصفوفة على صف كامل أو عمود كامل من الأصفار.
  2. تساوى صفان أو عمودان.
  3. كان أحد الصفوف (أو الأعمدة) مضاعفاً لصف (أو عمود) آخر.

---

## 3.3 خصائص المحددات (Properties of Determinants)
- **نظرية 3.5:** $\det(AB) = \det(A)\det(B)$.
- **نظرية 3.6:** لمصفوفة $A$ من الرتبة $n \times n$: **$\det(cA) = c^n \det(A)$**. *(تحذير: $\det(A + B) \ne \det(A) + \det(B)$ عموماً)*.
- **نظرية 3.7:** $A$ قابلة للعكس $\iff \det(A) \ne 0$.
- **نظرية 3.8:** إذا كانت $A$ قابلة للعكس فإن $\det(A^{-1}) = \frac{1}{\det(A)}$.
- **نظرية 3.9:** $\det(A^T) = \det(A)$.
- **الشروط الـ 6 المتكافئة للمصفوفة غير المنفردة ($n \times n$):** (1) $A$ قابلة للعكس، (2) $Ax = b$ له حل وحيد لكل $b$، (3) $Ax = 0$ له الحل التافه فقط، (4) $A$ مكافئة صفياً لـ $I_n$، (5) $A$ يمكن كتابتها كحاصل ضرب مصفوفات أولية، (6) $\det(A) \ne 0$.

---

## 3.4 تطبيقات المحددات (Applications of Determinants)
- **المصفوفة المرافقة (Adjoint):** $\text{adj}(A) = [C_{ij}]^T$ (منقول مصفوفة العوامل المرافقة).
  - **نظرية 3.10:** إذا كانت $A$ قابلة للعكس فإن $A^{-1} = \frac{1}{\det(A)} \text{adj}(A)$.
- **نظرية 3.11 (قاعدة كرامر - Cramer's Rule):** للنظام $Ax = b$ إذا كان $\det(A) \ne 0$:
  $$x_i = \frac{\det(A_i)}{\det(A)}, \quad i = 1, 2, \dots, n$$
  حيث $A_i$ هي المصفوفة $A$ بعد استبدال عمودها رقم $i$ بمتجه الثوابت $b$.
- **التطبيقات الهندسية:**
  - **مساحة المثلث** في $\mathbb{R}^2$ برؤوس $(x_1, y_1), (x_2, y_2), (x_3, y_3)$:
    $$\text{Area} = \pm \frac{1}{2} \det \begin{bmatrix} x_1 & y_1 & 1 \\ x_2 & y_2 & 1 \\ x_3 & y_3 & 1 \end{bmatrix}$$
  - **اختبار الاستقامة الواحدة (Collinear):** ثلاث نقاط على مستقيم واحد $\iff$ المحدد $= 0$.
  - **معادلة المستقيم** المار بنقطتين $(x_1, y_1), (x_2, y_2)$: استبدل الصف الأول بـ $(x, y, 1)$ وساوِ المحدد بالصفر.
  - **حجم رباعي الأوجه (Tetrahedron)** في $\mathbb{R}^3$: $\pm \frac{1}{6} \det$ لمصفوفة $4 \times 4$ (الأعمدة الثلاثة الأولى إحداثيات النقاط الأربع والعمود الرابع آحاد). وإذا $= 0$ فالنقاط في مستوى واحد (**Coplanar**)، وبنفس الطريقة تُوجد معادلة المستوى المار بـ 3 نقاط.

---

## 4.1 المتجهات في $\mathbb{R}^n$ (Vectors in $\mathbb{R}^n$)
- التمثيل الهندسي (قطعة مستقيمة موجهة) والتمثيل الجبري $v = (v_1, v_2, \dots, v_n)$.
- **الجمع والضرب القياسي:** $u + v = (u_1+v_1, \dots, u_n+v_n)$ و $cu = (cu_1, \dots, cu_n)$.
- **نظريات 4.1–4.3 (الخصائص العشر):** الإغلاق تحت الجمع والضرب القياسي، التبديل والتجميع في الجمع، وجود المتجه الصفري الوحيد $0$ والمعكوس الجمعي الوحيد $-v$، التوزيع على جمع المتجهات وجمع الثوابت، التجميع في الضرب القياسي، و $1v = v$.
- **التركيب الخطي:** $w = c_1v_1 + c_2v_2 + \dots + c_kv_k$.

---

## 4.4 مجموعات التوليد والاستقلال الخطي (Spanning Sets & Linear Independence)
- **مجموعة التوليد ($\text{span}(S)$):** مجموعة كل التراكيب الخطية الممكنة لمتجهات $S = \{v_1, \dots, v_k\}$.
  - **نظرية 4.7:** $\text{span}(S)$ يشكل فضاءً جزئياً (**Subspace**) من $V$.
- **الاستقلال الخطي (Linear Independence):** تكون $\{v_1, \dots, v_k\}$ **مستقلة خطياً** إذا كان للمعادلة المتجانسة:
  $$c_1v_1 + c_2v_2 + \dots + c_kv_k = 0$$
  **الحل التافه فقط** ($c_1 = \dots = c_k = 0$). وإذا وجد حل غير صفري فهي **مرتبطة خطياً (Linearly Dependent)**.
- **نظرية 4.8 ونتيجتها:** تكون مجموعة $\{v_1, \dots, v_k\}$ ($k \ge 2$) مرتبطة خطياً $\iff$ أمكن كتابة أحد المتجهات على الأقل كتركيب خطي من البقية. ومتجهان فقط يكونان مرتبطين خطياً $\iff$ كان أحدهما مضاعفاً قياسياً للآخر ($u = cv$).

---

## 5.1 الطول والضرب النقطي في $\mathbb{R}^n$ (Length & Dot Product in $\mathbb{R}^n$)
- **طول المتجه (Norm):** $\|v\| = \sqrt{v_1^2 + v_2^2 + \dots + v_n^2}$.
- **نظريات 5.1–5.2:** $\|cv\| = |c|\|v\|$، ومتجه الوحدة (**Unit Vector**) في اتجاه $v \ne 0$ هو $u = \frac{v}{\|v\|}$ (عملية التطبيع **Normalization**).
- **المسافة بين متجهين:** $d(u, v) = \|u - v\|$.
- **الضرب النقطي (Dot Product) وخصائصه (نظرية 5.3):** $u \cdot v = u_1v_1 + \dots + u_nv_n = u^T v$، وهو تبديلي وتوزيعي و $v \cdot v = \|v\|^2$.
- **نظرية 5.4 (متباينة كوشي-شوارتز):** $|u \cdot v| \le \|u\|\|v\|$.
- **الزاوية والتعامد:** $\cos\theta = \frac{u \cdot v}{\|u\|\|v\|}$ ($0 \le \theta \le \pi$). ويكون $u, v$ **متعامدين (Orthogonal)** $\iff u \cdot v = 0$.
- **نظرية 5.5 (متباينة المثلث):** $\|u + v\| \le \|u\| + \|v\|$.
- **نظرية 5.6 (نظرية فيثاغورس):** $u, v$ متعامدان $\iff \|u + v\|^2 = \|u\|^2 + \|v\|^2$.

---

## 7.1 القيم الذاتية والمتجهات الذاتية (Eigenvalues & Eigenvectors)
- لمصفوفة مربعة $A$ ($n \times n$): العدد $\lambda$ هو **قيمة ذاتية** والمتجه $x \ne 0$ هو **متجه ذاتي** إذا تحقق $Ax = \lambda x$.
- **نظرية 7.1:** مجموعة كل المتجهات الذاتية لـ $\lambda$ مع المتجه الصفري تشكل فضاءً جزئياً يسمى **الفضاء الذاتي (Eigenspace)**.
- **نظرية 7.2 (إيجاد القيم والمتجهات الذاتية):**
  1. أوجد جذور **المعادلة المميزة**: $\det(\lambda I - A) = 0$.
  2. لكل قيمة ذاتية $\lambda$، حل النظام المتجانس $(\lambda I - A)x = 0$ لإيجاد المتجهات الذاتية.
- **نظرية 7.3:** القيم الذاتية للمصفوفة المثلثية (عليا أو سفلى) أو القطرية هي **عناصر قطرها الرئيسي** مباشرة.

---

## 7.2 التقطير (Diagonalization)
- **المصفوفات المتشابهة:** $B = P^{-1}AP$ (لهما نفس القيم الذاتية - نظرية 7.4).
- تكون $A$ **قابلة للتقطير (Diagonalizable)** إذا وجدت $P$ قابلة للعكس بحيث $D = P^{-1}AP$ قطرية.
- **نظرية 7.5:** $A$ ($n \times n$) قابلة للتقطير $\iff$ تمتلك $n$ متجهات ذاتية **مستقلة خطياً**.
- **نظرية 7.6 (شرط كافٍ):** إذا كان لـ $A$ ($n \times n$) عدد $n$ من القيم الذاتية **المختلفة (Distinct)**، فإن $A$ قابلة للتقطير حتماً.
- **خطوات التقطير:** أوجد $n$ متجهات ذاتية مستقلة $p_1, \dots, p_n$، كوّن $P = [p_1 \mid \dots \mid p_n]$، فتكون $D = P^{-1}AP$ قطرية عناصرها القيم الذاتية المقابلة.

---

# ملخص الإحصاء والاحتمالات الكامل (Probability & Statistics)
**المقرر:** 202364-3 | **المرجع:** Walpole & Myers | **الفصول:** 1، 2، 3، 4، 5، 6، 8، 9، 10

## الفصل الأول: مقدمة في الإحصاء وتحليل البيانات (Introduction to Statistics)
- **المجتمع (Population):** مجموعة كل العناصر محل الدراسة (حجمه $N$، وخصائصه تسمى **Parameters** مثل $\mu, \sigma^2$).
- **العينة (Sample):** مجموعة جزئية من المجتمع (حجمها $n$، وخصائصها تسمى **Statistics** مثل $\bar{x}, S^2$).
- **مقياس النزعة المركزية - الوسط الحسابي للعينة:** $\bar{x} = \frac{\sum_{i=1}^n x_i}{n}$، ومن خصائصه الأساسية أن مجموع الانحرافات عن الوسط يساوي صفراً: $\sum_{i=1}^n (x_i - \bar{x}) = 0$.
- **مقاييس التشتت - التباين والانحراف المعياري للعينة:** (بدرجات حرية $df = n - 1$)
  $$S^2 = \frac{\sum_{i=1}^n (x_i - \bar{x})^2}{n - 1} = \frac{n\sum_{i=1}^n x_i^2 - \left(\sum_{i=1}^n x_i\right)^2}{n(n - 1)}, \qquad S = \sqrt{S^2}$$

---

## الفصل الثاني: الاحتمالات (Probability)
- **التجربة العشوائية وفضاء العينة ($S$ أو $\Omega$):** مجموعة كل النتائج الممكنة.
- **الحدث ($A$):** مجموعة جزئية من $S$. الحدث المستحيل $\phi$ ($P(\phi)=0$)، والحدث المؤكد $S$ ($P(S)=1$).
- **العمليات على الأحداث:** الاتحاد $A \cup B$ (وقوع أحدهما على الأقل)، التقاطع $A \cap B$ (وقوعهما معاً)، المتممة $A^c$ (عدم وقوع $A$).
- **الأحداث المتنافية (Mutually Exclusive):** $A \cap B = \phi$، وبالتالي $P(A \cap B) = 0$.
- **التوافيق (Combinations):** عدد طرق اختيار $r$ عنصراً من $n$ دون اعتبار للترتيب:
  $$\binom{n}{r} = \frac{n!}{r!(n-r)!}$$
- **مسلمات الاحتمال وتساوي الفرص:** $0 \le P(A) \le 1$، $P(S) = 1$، وعند تساوي الفرص: $P(A) = \frac{n(A)}{n(S)}$.
- **قواعد الجمع والمتممة:**
  - $P(A^c) = 1 - P(A)$
  - $P(A \cup B) = P(A) + P(B) - P(A \cap B)$
  - إذا كان $A$ و $B$ متنافيين: $P(A \cup B) = P(A) + P(B)$.
- **الاحتمال الشرطي (Conditional Probability):** احتمال وقوع $A$ بشرط وقوع $B$:
  $$P(A \mid B) = \frac{P(A \cap B)}{P(B)}, \quad P(B) > 0$$
- **استقلال الأحداث (Independence):** $A$ و $B$ مستقلان $\iff P(A \mid B) = P(A) \iff P(A \cap B) = P(A)P(B)$.
- **قاعدة الضرب:** $P(A \cap B) = P(B)P(A \mid B) = P(A)P(B \mid A)$.
- **قانون الاحتمال الكلي ونظرية بايز (Total Probability & Bayes' Rule):**
  إذا كانت $A_1, \dots, A_k$ أحداثاً متنافية تغطي $S$ بالكامل (تجزئة):
  $$P(B) = \sum_{i=1}^k P(A_i)P(B \mid A_i), \qquad P(A_i \mid B) = \frac{P(A_i)P(B \mid A_i)}{\sum_{j=1}^k P(A_j)P(B \mid A_j)}$$

---

## الفصل الثالث: المتغيرات العشوائية والتوزيعات الاحتمالية (Random Variables)
- **المتغير العشوائي المنفصل (Discrete R.V.):** يأخذ قيماً معدودة (محدودة أو قابلة للعد).
  - دالة الكتلة الاحتمالية (**PMF**): $f(x) = P(X=x) \ge 0$ و $\sum_x f(x) = 1$.
  - دالة التوزيع التراكمي (**CDF**): $F(x) = P(X \le x) = \sum_{t \le x} f(t)$.
  - **قواعد الفترات للمنفصل:** $P(a < X \le b) = F(b) - F(a)$، و $P(X \ge a) = 1 - P(X \le a - 1)$ للأعداد الصحيحة.
  - **مثال السحب بدون إرجاع (Hypergeometric):** $P(X=x) = \frac{\binom{k}{x}\binom{N-k}{n-x}}{\binom{N}{n}}$.
- **المتغير العشوائي المتصل (Continuous R.V.):** يأخذ أي قيمة في فترة متصلة.
  - دالة الكثافة الاحتمالية (**PDF**): $f(x) \ge 0$ و $\int_{-\infty}^{\infty} f(x)\,dx = 1$.
  - **خاصية جوهرية:** في المتغير المتصل **$P(X = a) = 0$ دائماً**، لذا $P(a \le X \le b) = P(a < X < b) = \int_a^b f(x)\,dx = F(b) - F(a)$.
  - دالة التوزيع التراكمي: $F(x) = \int_{-\infty}^x f(t)\,dt$، و $f(x) = F'(x)$.

---

## الفصل الرابع: التوقع الرياضي والتباين (Mathematical Expectation)
- **التوقع الرياضي / الوسط ($\mu_X = E(X)$):**
  - للمتغير المنفصل: $E(X) = \sum_x x f(x)$، و $E[g(X)] = \sum_x g(x) f(x)$.
  - للمتغير المتصل: $E(X) = \int_{-\infty}^{\infty} x f(x)\,dx$، و $E[g(X)] = \int_{-\infty}^{\infty} g(x) f(x)\,dx$.
- **التباين ($\sigma^2 = \text{Var}(X)$) والانحراف المعياري ($\sigma$):**
  $$\sigma^2 = E[(X - \mu)^2] = E(X^2) - [E(X)]^2 = E(X^2) - \mu^2$$
- **خصائص التوقع والتباين للتركيبات الخطية:**
  - $E(aX \pm b) = aE(X) \pm b$
  - $E(aX \pm bY) = aE(X) \pm bE(Y)$
  - $\text{Var}(aX \pm b) = a^2\text{Var}(X)$ (الثابت $b$ لا يؤثر في التباين!)
  - إذا كان $X$ و $Y$ **مستقلين**: $\text{Var}(aX \pm bY) = a^2\text{Var}(X) + b^2\text{Var}(Y)$ (التباينات تُجمع دائماً حتى مع إشارة الطرح!).
- **نظرية تشيبيشيف (Chebyshev's Theorem):** لأي توزيع احتمالي ولأي $k > 1$:
  $$P(\mu - k\sigma < X < \mu + k\sigma) \ge 1 - \frac{1}{k^2}$$

---

## الفصل الخامس: توزيعات احتمالية منفصلة (Discrete Probability Distributions)

| التوزيع | دالة الاحتمال $f(x)$ | الوسط ($\mu$) | التباين ($\sigma^2$) | الشروط والاستخدام |
| :--- | :--- | :---: | :---: | :--- |
| **Discrete Uniform** | $\frac{1}{k}$ لـ $x_1, \dots, x_k$ | $\frac{\sum x_i}{k}$ | $\frac{\sum (x_i-\mu)^2}{k}$ | تساوي احتمالات $k$ نتائج |
| **Binomial $b(x; n, p)$** | $\binom{n}{x} p^x (1-p)^{n-x}$ | $np$ | $np(1-p)$ | $n$ محاولات برنولي مستقلة باحتمال نجاح ثابت $p$ |
| **Poisson $p(x; \mu)$** | $\frac{e^{-\mu} \mu^x}{x!}$ | $\mu = \lambda t$ | $\mu$ | عدد الحوادث في فترة زمنية أو مكانية بمعدل $\lambda$ |

- **تقريب بواسون لذو الحدين:** عندما يكون $n$ كبيراً ($n \ge 20$) و $p$ صغيراً ($p \le 0.05$)، نستخدم بواسون بوسط $\mu = np$.

---

## الفصل السادس: توزيعات احتمالية متصلة (Continuous Probability Distributions)

- **التوزيع المنتظم المتصل (`Uniform [A, B]`):** $f(x) = \frac{1}{B-A}$ على $[A, B]$، $\mu = \frac{A+B}{2}$، $\sigma^2 = \frac{(B-A)^2}{12}$.
- **التوزيع الطبيعي (`Normal` $N(\mu, \sigma^2)$) والقياسي ($Z \sim N(0, 1)$):**
  - منحنى متماثل حول $\mu$، المساحة الكلية تحته $= 1$.
  - التحويل للقياسي: $Z = \frac{X - \mu}{\sigma}$.
  - قراءة جدول $Z$: يعطي $P(Z \le z)$، ورمز $Z_\alpha$ يعني القيمة التي مساحتها على اليمين تساوي $\alpha$ (أي $P(Z > Z_\alpha) = \alpha$).
- **التوزيع الأسي (`Exponential` $\text{Exp}(\beta)$):**
  - $f(x) = \frac{1}{\beta} e^{-x/\beta}$ لـ $x > 0$، حيث $\mu = \beta$ و $\sigma^2 = \beta^2$، و $P(X \le x) = 1 - e^{-x/\beta}$.
- **التقريب الطبيعي لتوزيع ذو الحدين:**
  - يُستخدم عندما **$np \ge 5$ و $nq \ge 5$** ($q = 1 - p$):
    $$Z = \frac{X - np}{\sqrt{npq}}$$
  - **تصحيح الاستمرارية ($\pm 0.5$):** $P(X = a) \approx P(a-0.5 < X < a+0.5)$، و $P(X \le a) \approx P(X < a+0.5)$، و $P(X \ge a) \approx P(X > a-0.5)$.

---

## الفصل الثامن: توزيعات المعاينة الأساسية (Sampling Distributions)
- **المتغير الإحصائي (Statistic):** دالة في قيم العينة فقط (لا يعتمد على معالم مجهولة).
- **توزيع وسط العينة $\bar{X}$:** $E(\bar{X}) = \mu$ و $\text{Var}(\bar{X}) = \frac{\sigma^2}{n}$ والخطأ المعياري $\sigma_{\bar{X}} = \frac{\sigma}{\sqrt{n}}$.
- **نظرية النهاية المركزية (Central Limit Theorem - CLT):** إذا كانت $n \ge 30$ (أو كان المجتمع طبيعياً أصلاً)، فإن:
  $$Z = \frac{\bar{X} - \mu}{\sigma / \sqrt{n}} \sim N(0, 1)$$
- **توزيع $t$ (t-distribution):** عندما يكون **$\sigma^2$ مجهولاً** ونستبدله بتباين العينة $S^2$ (بدرجات حرية $df = n - 1$):
  $$T = \frac{\bar{X} - \mu}{S / \sqrt{n}} \sim t(n - 1)$$
  خاصية التماثل: $t_{1-\alpha} = -t_\alpha$.

---

## الفصل التاسع: التقدير بفترة ثقة لعينة واحدة (One-Sample Estimation)
- **فترة الثقة $(1-\alpha)100\%$ للوسط $\mu$ عند معرفة $\sigma^2$ (أو $n \ge 30$):**
  $$\bar{X} \pm Z_{\alpha/2} \frac{\sigma}{\sqrt{n}}$$
  - **أقصى خطأ مسموح به:** $e = Z_{\alpha/2} \frac{\sigma}{\sqrt{n}}$.
  - **حجم العينة المطلوب لضمان خطأ لا يتجاوز $e$:** $n = \left(\frac{Z_{\alpha/2} \cdot \sigma}{e}\right)^2$ (يُقرّب دائماً للأعلى لأقرب عدد صحيح).
- **فترة الثقة للوسط $\mu$ عند جهل $\sigma^2$ ($n < 30$):**
  $$\bar{X} \pm t_{\alpha/2, \, df=n-1} \frac{S}{\sqrt{n}}$$
- **الخطأ المعياري (Standard Error):** $s.e.(\bar{X}) = \frac{\sigma}{\sqrt{n}}$ أو $\frac{S}{\sqrt{n}}$.

---

## الفصل العاشر: اختبارات الفروض لعينة واحدة (One-Sample Tests of Hypotheses)
- **الفرض الصفري ($H_0$):** فرض المساواة ($\mu = \mu_0$ أو $p = p_0$).
- **الفرض البديل ($H_1$):** ذو طرفين ($\mu \ne \mu_0$)، أو ذو طرف أيمن ($\mu > \mu_0$)، أو ذو طرف أيسر ($\mu < \mu_0$).
- **أنواع الأخطاء:**
  - **خطأ النوع الأول ($\alpha$):** رفض $H_0$ وهو صحيح (مستوى المعنوية).
  - **خطأ النوع الثاني ($\beta$):** عدم رفض $H_0$ وهو خاطئ.
- **خطوات الاختبار الأربع:** (1) كتابة $H_0, H_1$، (2) تحديد $\alpha$ ومنطقة الرفض الحرجة، (3) حساب إحصاء الاختبار، (4) اتخاذ القرار (رفض $H_0$ إذا وقع الإحصاء في منطقة الرفض).
- **إحصاءات الاختبار لعينة واحدة:**
  - **اختبار المتوسط $\mu$ ($\sigma^2$ معلوم أو $n \ge 30$):** $Z = \frac{\bar{X} - \mu_0}{\sigma / \sqrt{n}}$.
  - **اختبار المتوسط $\mu$ ($\sigma^2$ مجهول و $n < 30$):** $T = \frac{\bar{X} - \mu_0}{S / \sqrt{n}}$ بدرجات حرية $df = n - 1$.
  - **اختبار النسبة $p$:** $Z = \frac{\hat{p} - p_0}{\sqrt{p_0 q_0 / n}} = \frac{X - np_0}{\sqrt{np_0 q_0}}$ حيث $\hat{p} = \frac{X}{n}$ و $q_0 = 1 - p_0$.
