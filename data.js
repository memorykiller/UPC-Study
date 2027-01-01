const items=[
 {
  "entries": [
   "case01.cpp",
   "case02.cpp",
   "case03.cpp",
   "case04.cpp",
   "case05.cpp",
   "case06.cpp",
   "case07.cpp",
   "case08.cpp",
   "case09.cpp",
   "case10.cpp",
   "case11.cpp",
   "case12.cpp",
   "case13.cpp",
   "case14.cpp",
   "case15.cpp",
   "case16.cpp",
   "case17.cpp",
   "case18.cpp",
   "case19.cpp",
   "case20.cpp",
   "case21.cpp",
   "case22.cpp",
   "case23.cpp",
   "case24.cpp",
   "case25.cpp",
   "case26.cpp",
   "case27.cpp",
   "case28.cpp",
   "case29.cpp",
   "case30.cpp"
  ],
  "code": {
   "case01.cpp": "#include <iostream>\r\nusing namespace std;\r\n\r\nint main() {\r\n    int T;\r\n    cin >> T;\r\n    for (int i = 0; i < T; ++i) {\r\n        int a, b;\r\n        cin >> a >> b;\r\n        cout << a + b << '\\n';\r\n    }\r\n    return 0;\r\n}",
   "case02.cpp": "#include <iostream>\r\n#include <iomanip>\r\nusing namespace std;\r\n\r\nint main() {\r\n    int a, b;\r\n    cin >> a >> b;\r\n    double avg = (a + b) / 2.0;\r\n    cout << fixed << setprecision(2)\r\n         << avg << '\\n';\r\n    return 0;\r\n}",
   "case03.cpp": "#include <iostream>\r\nusing namespace std;\r\n\r\nint main() {\r\n    int h1, m1, h2, m2;\r\n    char colon;\r\n    cin >> h1 >> colon >> m1;\r\n    cin >> h2 >> colon >> m2;\r\n    int d = h2 * 60 + m2 - (h1 * 60 + m1);\r\n    if (d < 0) d += 24 * 60;\r\n    cout << d / 60 << ' ' << d % 60 << '\\n';\r\n    return 0;\r\n}",
   "case04.cpp": "#include <iostream>\r\nusing namespace std;\r\n\r\nint main() {\r\n    int n;\r\n    cin >> n;\r\n    int last = n % 10;\r\n    int rest = n / 10;\r\n    cout << last * 100 + rest << '\\n';\r\n    return 0;\r\n}",
   "case05.cpp": "#include <iostream>\r\nusing namespace std;\r\n\r\nint main() {\r\n    int a, b, c;\r\n    cin >> a >> b >> c;\r\n    int s = a + b + c;\r\n    int ans = 0;\r\n    if (s > 0) {\r\n        if (4*a >= 3*s) ans = 1;\r\n        else if (4*b >= 3*s) ans = 2;\r\n        else if (4*c >= 3*s) ans = 3;\r\n    }\r\n    cout << ans << '\\n';\r\n    return 0;\r\n}",
   "case06.cpp": "#include <iostream>\r\nusing namespace std;\r\n\r\nint main() {\r\n    int y;\r\n    cin >> y;\r\n    if (y % 400 == 0 ||\r\n        (y % 4 == 0 && y % 100 != 0)) {\r\n        cout << \"YES\\n\";\r\n    } else {\r\n        cout << \"NO\\n\";\r\n    }\r\n    return 0;\r\n}",
   "case07.cpp": "#include <iostream>\r\nusing namespace std;\r\n\r\nint main() {\r\n    int n;\r\n    cin >> n;\r\n    int a = n / 100;\r\n    int b = n / 10 % 10;\r\n    int c = n % 10;\r\n    if (a*a*a + b*b*b + c*c*c == n)\r\n        cout << \"YES\\n\";\r\n    else\r\n        cout << \"NO\\n\";\r\n    return 0;\r\n}",
   "case08.cpp": "#include <iostream>\r\nusing namespace std;\r\n\r\nint main() {\r\n    int x, count = 0, sum = 0;\r\n    while (cin >> x && x >= 0) {\r\n        ++count;\r\n        sum += x;\r\n    }\r\n    cout << count << ' ' << sum << '\\n';\r\n    return 0;\r\n}",
   "case09.cpp": "#include <iostream>\r\nusing namespace std;\r\n\r\nint main() {\r\n    int n;\r\n    cin >> n;\r\n    long long ans = 1;\r\n    for (int i = 2; i <= n; ++i) {\r\n        ans *= i;\r\n    }\r\n    cout << ans << '\\n';\r\n    return 0;\r\n}",
   "case10.cpp": "#include <iostream>\r\nusing namespace std;\r\n\r\nint main() {\r\n    int n;\r\n    cin >> n;\r\n    int a = 0, b = 1;\r\n    for (int i = 0; i < n; ++i) {\r\n        int next = a + b;\r\n        a = b;\r\n        b = next;\r\n    }\r\n    cout << a << '\\n';\r\n    return 0;\r\n}",
   "case11.cpp": "#include <iostream>\r\n#include <iomanip>\r\n#include <cmath>\r\nusing namespace std;\r\n\r\nint main() {\r\n    double a;\r\n    cin >> a;\r\n    double x = 0;\r\n    if (a > 0) {\r\n        x = a >= 1 ? a : 1;\r\n        while (true) {\r\n            double next = (x + a / x) / 2;\r\n            double diff = fabs(next - x);\r\n            x = next;\r\n            if (diff < 0.00001) break;\r\n        }\r\n    }\r\n    cout << fixed << setprecision(5) << x << '\\n';\r\n    return 0;\r\n}",
   "case12.cpp": "#include <iostream>\r\nusing namespace std;\r\n\r\nint main() {\r\n    int n;\r\n    cin >> n;\r\n    for (int x = 2; x <= n; ++x) {\r\n        int prime = 1;\r\n        for (int d = 2; d <= x/d; ++d) {\r\n            if (x % d == 0) {\r\n                prime = 0;\r\n                break;\r\n            }\r\n        }\r\n        if (prime) cout << x << '\\n';\r\n    }\r\n    return 0;\r\n}",
   "case13.cpp": "#include <iostream>\r\nusing namespace std;\r\n\r\nint main() {\r\n    int n;\r\n    cin >> n;\r\n    for (int i = 0; i < n; ++i) {\r\n        int L = n - 1 - i;\r\n        int R = L + n + 2*i - 1;\r\n        for (int j = 0; j <= R; ++j) {\r\n            if (j < L) cout << ' ';\r\n            else if (i == 0 || i == n-1 ||\r\n                     j == L || j == R) cout << '*';\r\n            else cout << ' ';\r\n        }\r\n        cout << '\\n';\r\n    }\r\n    return 0;\r\n}",
   "case14.cpp": "#include <iostream>\r\nusing namespace std;\r\n\r\nint main() {\r\n    int n, a[100];\r\n    cin >> n;\r\n    for (int i=0; i<n; ++i) cin >> a[i];\r\n    int best = 0;\r\n    for (int i=1; i<n; ++i)\r\n        if (a[i] > a[best]) best = i;\r\n    cout << a[best] << ' ' << best+1 << '\\n';\r\n    return 0;\r\n}",
   "case15.cpp": "#include <iostream>\r\nusing namespace std;\r\n\r\nint main() {\r\n    int a[100], n, x;\r\n    cin >> n;\r\n    for (int i=0; i<n; ++i) cin >> a[i];\r\n    cin >> x;\r\n    int p = 0;\r\n    while (p<n && a[p]<x) ++p;\r\n    for (int i=n; i>p; --i) a[i]=a[i-1];\r\n    a[p]=x;\r\n    ++n;\r\n    for (int i=0; i<n; ++i) {\r\n        if (i) cout << ' ';\r\n        cout << a[i];\r\n    }\r\n    cout << '\\n';\r\n    return 0;\r\n}",
   "case16.cpp": "#include <iostream>\r\nusing namespace std;\r\n\r\nint main() {\r\n    int n, a[100], x;\r\n    cin >> n;\r\n    for (int i=0; i<n; ++i) cin >> a[i];\r\n    cin >> x;\r\n    int k=0;\r\n    for (int i=0; i<n; ++i) {\r\n        if (a[i] != x) {\r\n            a[k] = a[i];\r\n            ++k;\r\n        }\r\n    }\r\n    for (int i=0; i<k; ++i) {\r\n        if (i) cout << ' ';\r\n        cout << a[i];\r\n    }\r\n    cout << '\\n';\r\n    return 0;\r\n}",
   "case17.cpp": "#include <iostream>\r\n#include <algorithm>\r\nusing namespace std;\r\n\r\nint main() {\r\n    int n, a[100];\r\n    cin >> n;\r\n    for (int i=0; i<n; ++i) cin >> a[i];\r\n    for (int i=0; i+1<n; ++i) {\r\n        int k=i;\r\n        for (int j=i+1; j<n; ++j)\r\n            if (a[j]<a[k]) k=j;\r\n        swap(a[i],a[k]);\r\n    }\r\n    for (int i=0; i<n; ++i) {\r\n        if (i) cout << ' ';\r\n        cout << a[i];\r\n    }\r\n    cout << '\\n';\r\n    return 0;\r\n}",
   "case18.cpp": "#include <iostream>\r\nusing namespace std;\r\n\r\nint main() {\r\n    int n, freq[6] = {};\r\n    cin >> n;\r\n    for (int i=0; i<n; ++i) {\r\n        int id;\r\n        cin >> id;\r\n        ++freq[id];\r\n    }\r\n    for (int id=1; id<=5; ++id) {\r\n        if (id>1) cout << ' ';\r\n        cout << freq[id];\r\n    }\r\n    cout << '\\n';\r\n    return 0;\r\n}",
   "case19.cpp": "#include <iostream>\r\nusing namespace std;\r\n\r\nint main() {\r\n    int r, c, a[20][20];\r\n    cin >> r >> c;\r\n    for (int i=0; i<r; ++i)\r\n        for (int j=0; j<c; ++j)\r\n            cin >> a[i][j];\r\n    for (int j=0; j<c; ++j) {\r\n        for (int i=0; i<r; ++i) {\r\n            if (i) cout << ' ';\r\n            cout << a[i][j];\r\n        }\r\n        cout << '\\n';\r\n    }\r\n    return 0;\r\n}",
   "case20.cpp": "#include <iostream>\r\nusing namespace std;\r\n\r\nint main() {\r\n    int n, sum=0;\r\n    cin >> n;\r\n    for (int i=0; i<n; ++i) {\r\n        for (int j=0; j<n; ++j) {\r\n            int x;\r\n            cin >> x;\r\n            if (i==j || i+j==n-1) sum+=x;\r\n        }\r\n    }\r\n    cout << sum << '\\n';\r\n    return 0;\r\n}",
   "case21.cpp": "#include <iostream>\r\n#include <string>\r\nusing namespace std;\r\n\r\nint main() {\r\n    string s;\r\n    getline(cin,s);\r\n    int digits=0;\r\n    for (int i=0; i<(int)s.size(); ++i) {\r\n        char c=s[i];\r\n        if (c>='A' && c<='Z')\r\n            s[i]=c-'A'+'a';\r\n        else if (c>='a' && c<='z')\r\n            s[i]=c-'a'+'A';\r\n        else if (c>='0' && c<='9')\r\n            ++digits;\r\n    }\r\n    cout << s << '\\n' << digits << '\\n';\r\n    return 0;\r\n}",
   "case22.cpp": "#include <iostream>\r\n#include <string>\r\nusing namespace std;\r\n\r\nint main() {\r\n    string s;\r\n    cin >> s;\r\n    int l=0, r=(int)s.size()-1;\r\n    while (l<r && s[l]==s[r]) {\r\n        ++l;\r\n        --r;\r\n    }\r\n    if (l>=r) cout << \"YES\\n\";\r\n    else cout << \"NO\\n\";\r\n    return 0;\r\n}",
   "case23.cpp": "#include <iostream>\r\n#include <string>\r\nusing namespace std;\r\n\r\nint main() {\r\n    string word;\r\n    int cnt=0;\r\n    while (cin >> word && word!=\"stop\") {\r\n        ++cnt;\r\n    }\r\n    cout << cnt << '\\n';\r\n    return 0;\r\n}",
   "case24.cpp": "#include <iostream>\r\n#include <limits>\r\n#include <string>\r\nusing namespace std;\r\n\r\nint main() {\r\n    int T;\r\n    cin >> T;\r\n    cin.ignore(numeric_limits<streamsize>::max(), '\\n');\r\n    for (int k=0; k<T; ++k) {\r\n        string s;\r\n        getline(cin,s);\r\n        int cnt=0;\r\n        for (char c : s)\r\n            if (c==' ') ++cnt;\r\n        cout << cnt << '\\n';\r\n    }\r\n    return 0;\r\n}",
   "case25.cpp": "#include <iostream>\r\n#include <iomanip>\r\n#include <cstring>\r\nusing namespace std;\r\nint countStars(const char s[], int n) {\r\n    int cnt=0;\r\n    for (int i=0; i<n; ++i)\r\n        if (s[i]=='*') ++cnt;\r\n    return cnt;\r\n}\r\nint main() {\r\n    char s[101];\r\n    cin >> setw(101) >> s;\r\n    int n = strlen(s);\r\n    int ans = countStars(s,n);\r\n    cout << ans << '\\n';\r\n    return 0;\r\n}",
   "case26.cpp": "#include <iostream>\r\nusing namespace std;\r\nint myGcd(int a, int b) {\r\n    while (b!=0) {\r\n        int r=a%b;\r\n        a=b;\r\n        b=r;\r\n    }\r\n    return a;\r\n}\r\nint main() {\r\n    int a,b;\r\n    cin >> a >> b;\r\n    cout << myGcd(a,b) << '\\n';\r\n    return 0;\r\n}",
   "case27.cpp": "#include <iostream>\r\nusing namespace std;\r\nvoid bounds(const int a[],int n,int *low,int *high) {\r\n    *low = a[0];\r\n    *high = a[0];\r\n    for (int i=1; i<n; ++i) {\r\n        if (a[i]<*low) *low=a[i];\r\n        if (a[i]>*high) *high=a[i];\r\n    }\r\n}\r\nint main() {\r\n    int n, a[100], lo, hi;\r\n    cin >> n;\r\n    for (int i=0; i<n; ++i) cin >> a[i];\r\n    bounds(a,n,&lo,&hi);\r\n    cout << lo << ' ' << hi << '\\n';\r\n    return 0;\r\n}",
   "case28.cpp": "#include <string>\r\n#include <iostream>\r\nusing namespace std;\r\nstruct Student {\r\n    string name;\r\n    int score;\r\n};\r\nint main() {\r\n    int n, best=0;\r\n    Student a[100];\r\n    cin >> n;\r\n    for (int i=0; i<n; ++i) {\r\n        cin >> a[i].name >> a[i].score;\r\n        if (a[i].score > a[best].score)\r\n            best=i;\r\n    }\r\n    cout << a[best].name << ' '\r\n         << a[best].score << '\\n';\r\n    return 0;\r\n}",
   "case29.cpp": "#include <string>\r\n#include <iostream>\r\n#include <algorithm>\r\nusing namespace std;\r\nstruct Team {\r\n    string name;\r\n    int pts, gd;\r\n};\r\nbool beforeTeam(const Team& a, const Team& b) {\r\n    if (a.pts!=b.pts) return a.pts>b.pts;\r\n    if (a.gd!=b.gd) return a.gd>b.gd;\r\n    return a.name<b.name;\r\n}\r\nint main() {\r\n    int n;\r\n    Team a[100];\r\n    cin >> n;\r\n    for (int i=0; i<n; ++i)\r\n        cin >> a[i].name >> a[i].pts >> a[i].gd;\r\n    sort(a,a+n,beforeTeam);\r\n    for (int i=0; i<n; ++i)\r\n        cout << a[i].name << '\\n';\r\n    return 0;\r\n}",
   "case30.cpp": "#include <iostream>\r\nusing namespace std;\r\nclass Rectangle {\r\nprivate:\r\n    int w, h;\r\npublic:\r\n    Rectangle(int x, int y) {\r\n        w=x;\r\n        h=y;\r\n    }\r\n    int area() const { return w*h; }\r\n    int perimeter() const { return 2*(w+h); }\r\n};\r\nint main() {\r\n    int x,y;\r\n    cin >> x >> y;\r\n    Rectangle r(x,y);\r\n    cout << r.area() << ' '\r\n         << r.perimeter() << '\\n';\r\n    return 0;\r\n}"
  },
  "c": "C++",
  "t": "C++ 例题源码",
  "g": "源码与练习",
  "e": "zip",
  "u": "files/学校课程复习资料/C++/期末复习/CPP-Examples.zip",
  "s": 0
 },
 {
  "c": "C++",
  "t": "C++ 期末复习精讲",
  "g": "期末复习",
  "e": "html",
  "u": "files/学校课程复习资料/C++/期末复习/CPP-Review.html",
  "s": 0.1
 },
 {
  "n": 40,
  "key": "6111e47f4c35baf0",
  "c": "C++",
  "t": "C++ 期末复习精讲",
  "g": "期末复习",
  "e": "pdf",
  "u": "files/学校课程复习资料/C++/期末复习/CPP-Review.pdf",
  "s": 0.6
 },
 {
  "c": "军事理论",
  "t": "军事理论 · 684 题",
  "g": "期末复习",
  "e": "html",
  "u": "files/学校课程复习资料/军事理论/military-review.html",
  "s": 0.2
 },
 {
  "n": 9,
  "key": "e42c2c539392a308",
  "c": "离散数学",
  "t": "第1章-基本习题答案",
  "g": "习题答案",
  "e": "pdf",
  "u": "files/学校课程复习资料/离散数学/习题答案/第1章-基本习题答案.pdf",
  "s": 1.3
 },
 {
  "n": 22,
  "key": "df7dbc6a2249f2ee",
  "c": "离散数学",
  "t": "第2章-基本习题答案",
  "g": "习题答案",
  "e": "pdf",
  "u": "files/学校课程复习资料/离散数学/习题答案/第2章-基本习题答案.pdf",
  "s": 1.4
 },
 {
  "n": 18,
  "key": "bff9bdac6fc188b8",
  "c": "离散数学",
  "t": "第3章-基本习题答案",
  "g": "习题答案",
  "e": "pdf",
  "u": "files/学校课程复习资料/离散数学/习题答案/第3章-基本习题答案.pdf",
  "s": 1.3
 },
 {
  "n": 16,
  "key": "c19d04781d9156f5",
  "c": "离散数学",
  "t": "第4章-基本习题答案",
  "g": "习题答案",
  "e": "pdf",
  "u": "files/学校课程复习资料/离散数学/习题答案/第4章-基本习题答案.pdf",
  "s": 4.2
 },
 {
  "n": 17,
  "key": "7603ce5e48d9d160",
  "c": "离散数学",
  "t": "第5章-基本习题答案",
  "g": "习题答案",
  "e": "pdf",
  "u": "files/学校课程复习资料/离散数学/习题答案/第5章-基本习题答案.pdf",
  "s": 5.8
 },
 {
  "n": 14,
  "key": "87bdc6c715e568e3",
  "c": "离散数学",
  "t": "第6章-基本习题答案",
  "g": "习题答案",
  "e": "docx",
  "u": "files/学校课程复习资料/离散数学/习题答案/第6章-基本习题答案.docx",
  "s": 1.1
 },
 {
  "n": 18,
  "key": "d0b188190fb1c42a",
  "c": "离散数学",
  "t": "第7章-基本习题答案+代码",
  "g": "习题答案",
  "e": "docx",
  "u": "files/学校课程复习资料/离散数学/习题答案/第7章-基本习题答案+代码.docx",
  "s": 2.3
 },
 {
  "n": 78,
  "key": "5b7fe0232fb1f1f8",
  "c": "离散数学",
  "t": "CH1-集合论",
  "g": "教师课件",
  "e": "pdf",
  "u": "files/学校课程复习资料/离散数学/教师课件/CH1-集合论.pdf",
  "s": 3.8
 },
 {
  "n": 138,
  "key": "151343f05c330710",
  "c": "离散数学",
  "t": "CH2-命题逻辑",
  "g": "教师课件",
  "e": "pdf",
  "u": "files/学校课程复习资料/离散数学/教师课件/CH2-命题逻辑.pdf",
  "s": 3.8
 },
 {
  "n": 109,
  "key": "dc3355022d84b4af",
  "c": "离散数学",
  "t": "CH3-谓词逻辑",
  "g": "教师课件",
  "e": "pptx",
  "u": "files/学校课程复习资料/离散数学/教师课件/CH3-谓词逻辑.pptx",
  "s": 3.1
 },
 {
  "n": 147,
  "key": "96b156e20db67fc1",
  "c": "离散数学",
  "t": "CH4-二元关系",
  "g": "教师课件",
  "e": "pptx",
  "u": "files/学校课程复习资料/离散数学/教师课件/CH4-二元关系.pptx",
  "s": 4.6
 },
 {
  "n": 147,
  "key": "a26b324abfe8771d",
  "c": "离散数学",
  "t": "CH5-特殊关系",
  "g": "教师课件",
  "e": "pptx",
  "u": "files/学校课程复习资料/离散数学/教师课件/CH5-特殊关系.pptx",
  "s": 6.2
 },
 {
  "n": 126,
  "key": "bcfba35956060f89",
  "c": "离散数学",
  "t": "CH6-图",
  "g": "教师课件",
  "e": "pptx",
  "u": "files/学校课程复习资料/离散数学/教师课件/CH6-图.pptx",
  "s": 1.8
 },
 {
  "n": 138,
  "key": "54f2fe9aa16468c8",
  "c": "离散数学",
  "t": "CH7-特殊图",
  "g": "教师课件",
  "e": "pptx",
  "u": "files/学校课程复习资料/离散数学/教师课件/CH7-特殊图.pptx",
  "s": 1.2
 },
 {
  "n": 80,
  "key": "77e9996b01163c10",
  "c": "离散数学",
  "t": "CH8-代数系统",
  "g": "教师课件",
  "e": "pptx",
  "u": "files/学校课程复习资料/离散数学/教师课件/CH8-代数系统.pptx",
  "s": 11.1
 },
 {
  "n": 36,
  "key": "cd6794d6a6e7c3ae",
  "c": "离散数学",
  "t": "CH9-群-上课",
  "g": "教师课件",
  "e": "pptx",
  "u": "files/学校课程复习资料/离散数学/教师课件/CH9-群-上课.pptx",
  "s": 5.7
 },
 {
  "n": 97,
  "key": "a7e61c7be37a4f07",
  "c": "离散数学",
  "t": "复习",
  "g": "教师课件",
  "e": "pptx",
  "u": "files/学校课程复习资料/离散数学/教师课件/复习.pptx",
  "s": 0.6
 },
 {
  "c": "离散数学",
  "t": "离散数学二轮复习 · 收藏版",
  "g": "期末复习",
  "e": "html",
  "u": "files/学校课程复习资料/离散数学/期末复习/discrete-review-bookmarks.html",
  "s": 14.3
 },
 {
  "c": "离散数学",
  "t": "离散数学二轮复习 · 基础版",
  "g": "期末复习",
  "e": "html",
  "u": "files/学校课程复习资料/离散数学/期末复习/discrete-review.html",
  "s": 14.3
 },
 {
  "n": 151,
  "key": "ea0fbd5db8969b3b",
  "c": "计算机导论",
  "t": "第1部分：计算基础",
  "g": "教师课件",
  "e": "pdf",
  "u": "files/学校课程复习资料/计算机导论/教师课件/第1部分：计算基础.pdf",
  "s": 11.6
 },
 {
  "n": 189,
  "key": "5722d7f4802fcf08",
  "c": "计算机导论",
  "t": "第2部分：硬件基础",
  "g": "教师课件",
  "e": "pdf",
  "u": "files/学校课程复习资料/计算机导论/教师课件/第2部分：硬件基础.pdf",
  "s": 7.1
 },
 {
  "n": 165,
  "key": "8fbab8fe95267062",
  "c": "计算机导论",
  "t": "第3部分：软件基础",
  "g": "教师课件",
  "e": "pdf",
  "u": "files/学校课程复习资料/计算机导论/教师课件/第3部分：软件基础.pdf",
  "s": 7.1
 },
 {
  "n": 111,
  "key": "92655fca992cf4c7",
  "c": "计算机导论",
  "t": "第4部分：网络基础",
  "g": "教师课件",
  "e": "pdf",
  "u": "files/学校课程复习资料/计算机导论/教师课件/第4部分：网络基础.pdf",
  "s": 4.4
 },
 {
  "n": 4,
  "key": "1055ad15f0123015",
  "c": "计算机导论",
  "t": "计算机导论期末复习重点与27道简答题",
  "g": "计算机导论",
  "e": "docx",
  "u": "files/学校课程复习资料/计算机导论/计算机导论期末复习重点与27道简答题.docx",
  "s": 0
 },
 {
  "n": 3,
  "key": "7f6528a6f4c198e6",
  "c": "通用英语",
  "t": "Report与Comment范文",
  "g": "A层次 · 图表写作",
  "e": "docx",
  "u": "files/学校课程复习资料/通用英语/A层次/图表写作/Report与Comment范文.docx",
  "s": 0
 },
 {
  "n": 2,
  "key": "c665a93a0dcb6f25",
  "c": "通用英语",
  "t": "图表作文必备词汇",
  "g": "A层次 · 图表写作",
  "e": "doc",
  "u": "files/学校课程复习资料/通用英语/A层次/图表写作/图表作文必备词汇.doc",
  "s": 0
 },
 {
  "n": 41,
  "key": "3768de03eb077ddc",
  "c": "通用英语",
  "t": "B2U2-Reading-2",
  "g": "A层次 · 教师课件",
  "e": "pptx",
  "u": "files/学校课程复习资料/通用英语/A层次/教师课件/B2U2-Reading-2.pptx",
  "s": 16.3
 },
 {
  "n": 37,
  "key": "af092c380db4021e",
  "c": "通用英语",
  "t": "英语图表作文写作方法",
  "g": "A层次 · 教师课件",
  "e": "ppt",
  "u": "files/学校课程复习资料/通用英语/A层次/教师课件/英语图表作文写作方法.ppt",
  "s": 1.9
 },
 {
  "n": 18,
  "key": "bb4864f924cbeab1",
  "c": "通用英语",
  "t": "问卷设计",
  "g": "A层次 · 教师课件",
  "e": "pptx",
  "u": "files/学校课程复习资料/通用英语/A层次/教师课件/问卷设计.pptx",
  "s": 0.3
 },
 {
  "n": 1,
  "key": "3c725a4b4adfb00e",
  "c": "通用英语",
  "t": "2026级-2-1-A层次口语话题",
  "g": "A层次 · 期末口语",
  "e": "docx",
  "u": "files/学校课程复习资料/通用英语/A层次/期末口语/2026级-2-1-A层次口语话题.docx",
  "s": 0
 },
 {
  "c": "通用英语",
  "t": "B2U2-01",
  "g": "A层次 · 配套视频",
  "e": "mp4",
  "u": "files/学校课程复习资料/通用英语/A层次/配套视频/B2U2-01.mp4",
  "s": 3.5
 },
 {
  "c": "通用英语",
  "t": "B2U2-02",
  "g": "A层次 · 配套视频",
  "e": "mp4",
  "u": "files/学校课程复习资料/通用英语/A层次/配套视频/B2U2-02.mp4",
  "s": 3.7
 },
 {
  "c": "通用英语",
  "t": "B2U2-03",
  "g": "A层次 · 配套视频",
  "e": "mp4",
  "u": "files/学校课程复习资料/通用英语/A层次/配套视频/B2U2-03.mp4",
  "s": 3.9
 },
 {
  "c": "通用英语",
  "t": "B2U2-04",
  "g": "A层次 · 配套视频",
  "e": "mp4",
  "u": "files/学校课程复习资料/通用英语/A层次/配套视频/B2U2-04.mp4",
  "s": 3.9
 },
 {
  "c": "通用英语",
  "t": "B2U2-05",
  "g": "A层次 · 配套视频",
  "e": "mp4",
  "u": "files/学校课程复习资料/通用英语/A层次/配套视频/B2U2-05.mp4",
  "s": 4
 },
 {
  "c": "通用英语",
  "t": "B2U2-06",
  "g": "A层次 · 配套视频",
  "e": "mp4",
  "u": "files/学校课程复习资料/通用英语/A层次/配套视频/B2U2-06.mp4",
  "s": 3.1
 },
 {
  "n": 1,
  "key": "fef88f0844627c44",
  "c": "通用英语",
  "t": "调查报告示例",
  "g": "A层次 · 阶段测评",
  "e": "docx",
  "u": "files/学校课程复习资料/通用英语/A层次/阶段测评/调查报告示例.docx",
  "s": 0
 },
 {
  "n": 1,
  "key": "3251fae74d7ce18f",
  "c": "通用英语",
  "t": "问卷示例",
  "g": "A层次 · 阶段测评",
  "e": "docx",
  "u": "files/学校课程复习资料/通用英语/A层次/阶段测评/问卷示例.docx",
  "s": 0.1
 },
 {
  "n": 1,
  "key": "ea5cbb07b7a4cc40",
  "c": "通用英语",
  "t": "阶段测评要求",
  "g": "A层次 · 阶段测评",
  "e": "docx",
  "u": "files/学校课程复习资料/通用英语/A层次/阶段测评/阶段测评要求.docx",
  "s": 0
 },
 {
  "c": "编程工具",
  "t": "编程环境配置指南",
  "g": "配置指南",
  "e": "html",
  "u": "files/软件工程学习指南/UPC-Cpp-Guide.html",
  "s": 0
 },
 {
  "n": 5,
  "key": "12ba60aaea40aba5",
  "c": "编程工具",
  "t": "编程环境配置指南",
  "g": "配置指南",
  "e": "pdf",
  "u": "files/软件工程学习指南/UPC-Cpp-Guide.pdf",
  "s": 0.3
 },
 {
  "entries": [
   "UPC-Lab/average.cpp",
   "UPC-Lab/.gitignore",
   "UPC-Lab/.vscode/tasks.json",
   "UPC-Lab/.vscode/launch.json",
   "UPC-Lab/.vscode/c_cpp_properties.json",
   "UPC-Lab/README.txt"
  ],
  "code": {
   "UPC-Lab/average.cpp": "#include <iostream>\nint main() {\n    int a, b;\n    std::cin >> a >> b;\n    int total = a + b;\n    double avg = total / 2.0;\n    std::cout << avg << '\\n';\n    return 0;\n}\n"
  },
  "c": "编程工具",
  "t": "编程环境练习包",
  "g": "源码与练习",
  "e": "zip",
  "u": "files/软件工程学习指南/UPC-Lab.zip",
  "s": 0
 },
 {
  "n": 64,
  "key": "e79a1e27e0b316e3",
  "c": "培养方案",
  "t": "2026级本科培养方案",
  "g": "培养方案",
  "e": "pdf",
  "u": "files/石大校园指南/本科培养方案/2026级本科培养方案.pdf",
  "s": 11.2
 },
 {
  "n": 13,
  "key": "663c8238513dc6aa",
  "c": "培养方案",
  "t": "2026级软件工程节选",
  "g": "培养方案",
  "e": "pdf",
  "u": "files/石大校园指南/本科培养方案/2026级软件工程节选.pdf",
  "s": 11.2
 },
 {
  "t": "2024-2025 · 试题",
  "g": "期末试题",
  "c": "高等数学",
  "e": "pdf",
  "u": "files/学校课程复习资料/高等数学/历年真题/高数2-1/2024-2025/2024-2025-试题.pdf",
  "s": 1.3,
  "n": 5,
  "key": "c2f0453f2381cde1"
 },
 {
  "t": "2024-2025 · 参考答案（AI 整理）",
  "g": "参考答案",
  "c": "高等数学",
  "e": "pdf",
  "u": "files/学校课程复习资料/高等数学/历年真题/高数2-1/2024-2025/2024-2025-参考答案（AI整理）.pdf",
  "s": 0.3,
  "n": 8,
  "key": "7a8504edf585a01c"
 },
 {
  "t": "2023-2024 · 试题",
  "g": "期末试题",
  "c": "高等数学",
  "e": "pdf",
  "u": "files/学校课程复习资料/高等数学/历年真题/高数2-1/2023-2024/2023-2024-试题.pdf",
  "s": 1.2,
  "n": 5,
  "key": "f2e17f6d483f4996"
 },
 {
  "t": "2023-2024 · 参考答案",
  "g": "参考答案",
  "c": "高等数学",
  "e": "pdf",
  "u": "files/学校课程复习资料/高等数学/历年真题/高数2-1/2023-2024/2023-2024-参考答案.pdf",
  "s": 2,
  "n": 4,
  "key": "542944b2f3333ca1"
 },
 {
  "t": "2022-2023 · 试题",
  "g": "期末试题",
  "c": "高等数学",
  "e": "pdf",
  "u": "files/学校课程复习资料/高等数学/历年真题/高数2-1/2022-2023/2022-2023-试题.pdf",
  "s": 1.2,
  "n": 4,
  "key": "36c7092d5b5fdc0e"
 },
 {
  "t": "2022-2023 · 参考答案",
  "g": "参考答案",
  "c": "高等数学",
  "e": "pdf",
  "u": "files/学校课程复习资料/高等数学/历年真题/高数2-1/2022-2023/2022-2023-参考答案.pdf",
  "s": 2.5,
  "n": 5,
  "key": "c0457b58f367c535"
 },
 {
  "t": "2020-2021 · 试题",
  "g": "期末试题",
  "c": "高等数学",
  "e": "pdf",
  "u": "files/学校课程复习资料/高等数学/历年真题/高数2-1/2020-2021/2020-2021-试题.pdf",
  "s": 1,
  "n": 3,
  "key": "f785adea9f8d1708"
 },
 {
  "t": "2020-2021 · 参考答案",
  "g": "参考答案",
  "c": "高等数学",
  "e": "pdf",
  "u": "files/学校课程复习资料/高等数学/历年真题/高数2-1/2020-2021/2020-2021-参考答案.pdf",
  "s": 1.6,
  "n": 4,
  "key": "4001dfaa57bcaec6"
 },
 {
  "t": "2019-2020 未标卷别 · 试题",
  "g": "期末试题",
  "c": "高等数学",
  "e": "pdf",
  "u": "files/学校课程复习资料/高等数学/历年真题/高数2-1/2019-2020/2019-2020-未标卷别-试题.pdf",
  "s": 1.5,
  "n": 5,
  "key": "3fc415034739990c"
 },
 {
  "t": "2019-2020 未标卷别 · 参考答案（AI 整理）",
  "g": "参考答案",
  "c": "高等数学",
  "e": "pdf",
  "u": "files/学校课程复习资料/高等数学/历年真题/高数2-1/2019-2020/2019-2020-未标卷别-参考答案（AI整理）.pdf",
  "s": 0.3,
  "n": 8,
  "key": "f6c85b062052005b"
 },
 {
  "t": "2019-2020 A卷 · 试题",
  "g": "期末试题",
  "c": "高等数学",
  "e": "pdf",
  "u": "files/学校课程复习资料/高等数学/历年真题/高数2-1/2019-2020/2019-2020-A卷-试题.pdf",
  "s": 0.9,
  "n": 3,
  "key": "2ad3cfd1407b3966"
 },
 {
  "t": "2019-2020 A卷 · 参考答案",
  "g": "参考答案",
  "c": "高等数学",
  "e": "pdf",
  "u": "files/学校课程复习资料/高等数学/历年真题/高数2-1/2019-2020/2019-2020-A卷-参考答案.pdf",
  "s": 2.2,
  "n": 6,
  "key": "f76505ca02d0d50d"
 },
 {
  "t": "2019-2020 B卷 · 试题",
  "g": "期末试题",
  "c": "高等数学",
  "e": "pdf",
  "u": "files/学校课程复习资料/高等数学/历年真题/高数2-1/2019-2020/2019-2020-B卷-试题.pdf",
  "s": 0.8,
  "n": 3,
  "key": "c877b6113ff09669"
 },
 {
  "t": "2019-2020 B卷 · 参考答案",
  "g": "参考答案",
  "c": "高等数学",
  "e": "pdf",
  "u": "files/学校课程复习资料/高等数学/历年真题/高数2-1/2019-2020/2019-2020-B卷-参考答案.pdf",
  "s": 2.2,
  "n": 5,
  "key": "16aa22387ea73424"
 },
 {
  "t": "2018-2019 未标卷别 · 试题",
  "g": "期末试题",
  "c": "高等数学",
  "e": "pdf",
  "u": "files/学校课程复习资料/高等数学/历年真题/高数2-1/2018-2019/2018-2019-未标卷别-试题.pdf",
  "s": 0.9,
  "n": 4,
  "key": "07ce03b34e791db2"
 },
 {
  "t": "2018-2019 未标卷别 · 参考答案（AI 整理）",
  "g": "参考答案",
  "c": "高等数学",
  "e": "pdf",
  "u": "files/学校课程复习资料/高等数学/历年真题/高数2-1/2018-2019/2018-2019-未标卷别-参考答案（AI整理）.pdf",
  "s": 0.3,
  "n": 6,
  "key": "838496009b592414"
 },
 {
  "t": "2018-2019 A卷 · 试题",
  "g": "期末试题",
  "c": "高等数学",
  "e": "pdf",
  "u": "files/学校课程复习资料/高等数学/历年真题/高数2-1/2018-2019/2018-2019-A卷-试题.pdf",
  "s": 0.9,
  "n": 3,
  "key": "e98f815b0f26d093"
 },
 {
  "t": "2018-2019 A卷 · 参考答案",
  "g": "参考答案",
  "c": "高等数学",
  "e": "pdf",
  "u": "files/学校课程复习资料/高等数学/历年真题/高数2-1/2018-2019/2018-2019-A卷-参考答案.pdf",
  "s": 1.8,
  "n": 4,
  "key": "52fa87777b15f15f"
 },
 {
  "t": "2017-2018 · 试题",
  "g": "期末试题",
  "c": "高等数学",
  "e": "pdf",
  "u": "files/学校课程复习资料/高等数学/历年真题/高数2-1/2017-2018/2017-2018-试题.pdf",
  "s": 1.4,
  "n": 5,
  "key": "efce32a742b354db"
 },
 {
  "t": "2017-2018 · 参考答案（AI 整理）",
  "g": "参考答案",
  "c": "高等数学",
  "e": "pdf",
  "u": "files/学校课程复习资料/高等数学/历年真题/高数2-1/2017-2018/2017-2018-参考答案（AI整理）.pdf",
  "s": 0.3,
  "n": 8,
  "key": "9626c2b574ebcb44"
 },
 {
  "t": "2016-2017 单行版 · 试题",
  "g": "期末试题",
  "c": "高等数学",
  "e": "pdf",
  "u": "files/学校课程复习资料/高等数学/历年真题/高数2-1/2016-2017/2016-2017-单行版-试题.pdf",
  "s": 0.4,
  "n": 6,
  "key": "66590fbaf4e1e235"
 },
 {
  "t": "2016-2017 单行版 · 参考答案",
  "g": "参考答案",
  "c": "高等数学",
  "e": "pdf",
  "u": "files/学校课程复习资料/高等数学/历年真题/高数2-1/2016-2017/2016-2017-单行版-参考答案.pdf",
  "s": 0.5,
  "n": 4,
  "key": "2a21cbe3ca48db13"
 },
 {
  "t": "2016-2017 A卷扫描版 · 试题",
  "g": "期末试题",
  "c": "高等数学",
  "e": "pdf",
  "u": "files/学校课程复习资料/高等数学/历年真题/高数2-1/2016-2017/2016-2017-A卷扫描版-试题.pdf",
  "s": 1,
  "n": 3,
  "key": "df90adf50a0004b0"
 },
 {
  "t": "2016-2017 A卷扫描版 · 参考答案",
  "g": "参考答案",
  "c": "高等数学",
  "e": "pdf",
  "u": "files/学校课程复习资料/高等数学/历年真题/高数2-1/2016-2017/2016-2017-A卷扫描版-参考答案.pdf",
  "s": 2,
  "n": 4,
  "key": "4930899599f5604e"
 },
 {
  "t": "2015-2016 A卷 · 试题",
  "g": "期末试题",
  "c": "高等数学",
  "e": "pdf",
  "u": "files/学校课程复习资料/高等数学/历年真题/高数2-1/2015-2016/2015-2016-A卷-试题.pdf",
  "s": 0.3,
  "n": 7,
  "key": "ba12a2f1339436a8"
 },
 {
  "t": "2015-2016 A卷 · 参考答案",
  "g": "参考答案",
  "c": "高等数学",
  "e": "pdf",
  "u": "files/学校课程复习资料/高等数学/历年真题/高数2-1/2015-2016/2015-2016-A卷-参考答案.pdf",
  "s": 0.4,
  "n": 9,
  "key": "ad580ee7a173369f"
 },
 {
  "t": "2014-2015 A卷 · 试题",
  "g": "期末试题",
  "c": "高等数学",
  "e": "pdf",
  "u": "files/学校课程复习资料/高等数学/历年真题/高数2-1/2014-2015/2014-2015-A卷-试题.pdf",
  "s": 0.2,
  "n": 6,
  "key": "0544f7e2d4e66c6a"
 },
 {
  "t": "2014-2015 A卷 · 参考答案",
  "g": "参考答案",
  "c": "高等数学",
  "e": "pdf",
  "u": "files/学校课程复习资料/高等数学/历年真题/高数2-1/2014-2015/2014-2015-A卷-参考答案.pdf",
  "s": 0.3,
  "n": 9,
  "key": "c1b8a91e2d71e75b"
 },
 {
  "t": "2013-2014 A卷 · 试题",
  "g": "期末试题",
  "c": "高等数学",
  "e": "pdf",
  "u": "files/学校课程复习资料/高等数学/历年真题/高数2-1/2013-2014/2013-2014-A卷-试题.pdf",
  "s": 0.3,
  "n": 5,
  "key": "e540b9ab6d9882f6"
 },
 {
  "t": "2013-2014 A卷 · 参考答案",
  "g": "参考答案",
  "c": "高等数学",
  "e": "pdf",
  "u": "files/学校课程复习资料/高等数学/历年真题/高数2-1/2013-2014/2013-2014-A卷-参考答案.pdf",
  "s": 0.3,
  "n": 6,
  "key": "d8a35d2fae897ddc"
 },
 {
  "t": "2012-2013 A卷 · 试题",
  "g": "期末试题",
  "c": "高等数学",
  "e": "pdf",
  "u": "files/学校课程复习资料/高等数学/历年真题/高数2-1/2012-2013/2012-2013-A卷-试题.pdf",
  "s": 0.2,
  "n": 4,
  "key": "47aa032e8c773a6c"
 },
 {
  "t": "2012-2013 A卷 · 参考答案",
  "g": "参考答案",
  "c": "高等数学",
  "e": "pdf",
  "u": "files/学校课程复习资料/高等数学/历年真题/高数2-1/2012-2013/2012-2013-A卷-参考答案.pdf",
  "s": 0.3,
  "n": 4,
  "key": "3e457609e6310f20"
 },
 {
  "t": "2011-2012 A卷 · 试题",
  "g": "期末试题",
  "c": "高等数学",
  "e": "pdf",
  "u": "files/学校课程复习资料/高等数学/历年真题/高数2-1/2011-2012/2011-2012-A卷-试题.pdf",
  "s": 0.1,
  "n": 4,
  "key": "37704b78581fc5a7"
 },
 {
  "t": "2011-2012 A卷 · 参考答案",
  "g": "参考答案",
  "c": "高等数学",
  "e": "pdf",
  "u": "files/学校课程复习资料/高等数学/历年真题/高数2-1/2011-2012/2011-2012-A卷-参考答案.pdf",
  "s": 0.2,
  "n": 6,
  "key": "1a77fbffc7fd287d"
 },
 {
  "t": "2010-2011 A、B卷 · 试题",
  "g": "期末试题",
  "c": "高等数学",
  "e": "pdf",
  "u": "files/学校课程复习资料/高等数学/历年真题/高数2-1/2010-2011/2010-2011-A、B卷-试题.pdf",
  "s": 0.2,
  "n": 9,
  "key": "d624aa735a6c8a79"
 },
 {
  "t": "2010-2011 A、B卷 · 参考答案",
  "g": "参考答案",
  "c": "高等数学",
  "e": "pdf",
  "u": "files/学校课程复习资料/高等数学/历年真题/高数2-1/2010-2011/2010-2011-A、B卷-参考答案.pdf",
  "s": 0.3,
  "n": 10,
  "key": "3b2b65715e3428cb"
 },
 {
  "t": "2009-2010 A卷 · 试题",
  "g": "期末试题",
  "c": "高等数学",
  "e": "pdf",
  "u": "files/学校课程复习资料/高等数学/历年真题/高数2-1/2009-2010/2009-2010-A卷-试题.pdf",
  "s": 0.1,
  "n": 4,
  "key": "1b445a477277ebe8"
 },
 {
  "t": "2009-2010 A卷 · 参考答案",
  "g": "参考答案",
  "c": "高等数学",
  "e": "pdf",
  "u": "files/学校课程复习资料/高等数学/历年真题/高数2-1/2009-2010/2009-2010-A卷-参考答案.pdf",
  "s": 0.1,
  "n": 4,
  "key": "72a683d442724127"
 },
 {
  "t": "2008-2009 A卷 · 含答案试卷",
  "g": "含答案试卷",
  "c": "高等数学",
  "e": "pdf",
  "u": "files/学校课程复习资料/高等数学/历年真题/高数2-1/2008-2009/2008-2009-A卷-含答案试卷.pdf",
  "s": 0.2,
  "n": 7,
  "key": "4bb71208d0e371af"
 },
 {
  "t": "2007-2008 A卷 · 含答案试卷",
  "g": "含答案试卷",
  "c": "高等数学",
  "e": "pdf",
  "u": "files/学校课程复习资料/高等数学/历年真题/高数2-1/2007-2008/2007-2008-A卷-含答案试卷.pdf",
  "s": 0.3,
  "n": 5,
  "key": "17f43ace4be138c4"
 },
 {
  "t": "2006-2007 A卷 · 含答案试卷",
  "g": "含答案试卷",
  "c": "高等数学",
  "e": "pdf",
  "u": "files/学校课程复习资料/高等数学/历年真题/高数2-1/2006-2007/2006-2007-A卷-含答案试卷.pdf",
  "s": 0.4,
  "n": 5,
  "key": "0da4979ba88be058"
 }
]