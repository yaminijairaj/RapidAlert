import 'package:flutter/material.dart';
import 'package:http/http.dart' as http;
import 'dart:convert';

void main() {
  runApp(const MyApp());
}

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'RapidAlert',
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(
          seedColor: Colors.deepOrange, // Warning color theme
          brightness: Brightness.dark,
        ),
        useMaterial3: true,
      ),
      home: const DashboardPage(),
    );
  }
}

class DashboardPage extends StatefulWidget {
  const DashboardPage({super.key});

  @override
  State<DashboardPage> createState() => _DashboardPageState();
}

class _DashboardPageState extends State<DashboardPage> {
  int _selectedIndex = 0;

  static const List<Widget> _pages = <Widget>[
    HomePage(),
    AlertsPage(),
    SafetyPage(),
  ];

  void _onItemTapped(int index) {
    setState(() {
      _selectedIndex = index;
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: _pages.elementAt(_selectedIndex),
      bottomNavigationBar: NavigationBar(
        onDestinationSelected: _onItemTapped,
        selectedIndex: _selectedIndex,
        destinations: const <Widget>[
          NavigationDestination(
            icon: Icon(Icons.home_outlined),
            selectedIcon: Icon(Icons.home),
            label: 'Home',
          ),
          NavigationDestination(
            icon: Icon(Icons.notifications_outlined),
            selectedIcon: Icon(Icons.notifications),
            label: 'Alerts',
          ),
          NavigationDestination(
            icon: Icon(Icons.health_and_safety_outlined),
            selectedIcon: Icon(Icons.health_and_safety),
            label: 'Safety',
          ),
        ],
      ),
    );
  }
}

class HomePage extends StatelessWidget {
  const HomePage({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('RapidAlert'),
        actions: [
          IconButton(
            icon: const Icon(Icons.person),
            onPressed: () {},
          ),
        ],
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(16.0),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Container(
              padding: const EdgeInsets.all(16),
              decoration: BoxDecoration(
                color: Colors.red.withOpacity(0.2),
                borderRadius: BorderRadius.circular(12),
                border: Border.all(color: Colors.red),
              ),
              child: Row(
                children: [
                  const Icon(Icons.warning_amber, color: Colors.red),
                  const SizedBox(width: 12),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: const [
                        Text('Active Alerts in Area', style: TextStyle(fontWeight: FontWeight.bold, color: Colors.red)),
                        Text('2 Critical Landslide Warnings', style: TextStyle(fontSize: 12)),
                      ],
                    ),
                  ),
                ],
              ),
            ),
            const SizedBox(height: 20),
            const Text('Current Conditions', style: TextStyle(fontWeight: FontWeight.bold)),
            const SizedBox(height: 10),
            const WeatherWidget(),
            const SizedBox(height: 20),
            const Text('Recent Alerts', style: TextStyle(fontWeight: FontWeight.bold)),
            const SizedBox(height: 10),
            const AlertsList(limit: 3),
          ],
        ),
      ),
    );
  }
}

class WeatherWidget extends StatefulWidget {
  const WeatherWidget({super.key});

  @override
  State<WeatherWidget> createState() => _WeatherWidgetState();
}

class _WeatherWidgetState extends State<WeatherWidget> {
  Map<String, dynamic>? _weatherData;
  bool _loading = true;

  @override
  void initState() {
    super.initState();
    _fetchWeather();
  }

  Future<void> _fetchWeather() async {
    try {
      // Kochi, Kerala coordinates
      final response = await http.get(Uri.parse(
          'https://api.open-meteo.com/v1/forecast?latitude=9.9312&longitude=76.2673&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m'));
      
      if (response.statusCode == 200) {
        setState(() {
          _weatherData = json.decode(response.body)['current'];
          _loading = false;
        });
      }
    } catch (e) {
      if (mounted) setState(() => _loading = false);
    }
  }

  String _getWeatherCondition(int code) {
    if (code == 0) return "Sunny";
    if (code < 3) return "Cloudy";
    if (code < 68) return "Rainy";
    return "Stormy";
  }

  @override
  Widget build(BuildContext context) {
    if (_loading) return const Card(child: Padding(padding: EdgeInsets.all(20), child: Center(child: CircularProgressIndicator())));

    if (_weatherData == null) {
      return const Card(child: Padding(padding: EdgeInsets.all(16), child: Text("Weather Unavailable")));
    }

    return Card(
      elevation: 2,
      child: Padding(
        padding: const EdgeInsets.all(16.0),
        child: Column(
          children: [
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    const Text('Kochi, Kerala', style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold)),
                    Text(_getWeatherCondition(_weatherData!['weather_code']), style: TextStyle(color: Theme.of(context).primaryColor, fontWeight: FontWeight.bold)),
                  ],
                ),
                Icon(Icons.cloud, size: 40, color: Theme.of(context).primaryColor),
              ],
            ),
            const Divider(height: 24),
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceAround,
              children: [
                _WeatherItem(label: 'Temp', value: '${_weatherData!['temperature_2m']}°C'),
                _WeatherItem(label: 'Humidity', value: '${_weatherData!['relative_humidity_2m']}%'),
                _WeatherItem(label: 'Wind', value: '${_weatherData!['wind_speed_10m']} km/h'),
              ],
            ),
          ],
        ),
      ),
    );
  }
}

class _WeatherItem extends StatelessWidget {
  final String label;
  final String value;
  const _WeatherItem({required this.label, required this.value});

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        Text(value, style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 16)),
        Text(label, style: const TextStyle(fontSize: 12, color: Colors.grey)),
      ],
    );
  }
}

class AlertsList extends StatelessWidget {
  final int? limit;
  const AlertsList({super.key, this.limit});

  @override
  Widget build(BuildContext context) {
    final alerts = [
      {
        'title': 'High Landslide Risk',
        'location': 'Meppadi, Wayanad',
        'severity': 'Critical',
        'desc': 'Soil Saturation 92%. Heavy rainfall 45mm/hr.',
        'color': Colors.red,
      },
      {
        'title': 'Soil Instability',
        'location': 'Munnar, Idukki',
        'severity': 'Warning',
        'desc': 'Moisture capacity > 85%. Land movement detected.',
        'color': Colors.deepOrange,
      },
      {
        'title': 'Heavy Rainfall',
        'location': 'Ranni, Pathanamthitta',
        'severity': 'Moderate',
        'desc': 'Rainfall 30mm/hr. Monitoring slopes.',
        'color': Colors.amber,
      },
      {
        'title': 'Precautionary Advisory',
        'location': 'Vagamon, Kottayam',
        'severity': 'Info',
        'desc': 'Soil moisture levels rising (60%).',
        'color': Colors.blue,
      },
    ];

    final displayList = limit != null ? alerts.take(limit!).toList() : alerts;

    return ListView.builder(
      shrinkWrap: true,
      physics: const NeverScrollableScrollPhysics(),
      itemCount: displayList.length,
      itemBuilder: (context, index) {
        final alert = displayList[index];
        return Card(
          elevation: 0,
          color: (alert['color'] as Color).withOpacity(0.1),
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(12),
            side: BorderSide(color: (alert['color'] as Color).withOpacity(0.3)),
          ),
          margin: const EdgeInsets.only(bottom: 12),
          child: ListTile(
            contentPadding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
            leading: CircleAvatar(
              backgroundColor: (alert['color'] as Color).withOpacity(0.2),
              child: Icon(Icons.warning_amber, color: alert['color'] as Color),
            ),
            title: Text(alert['title'] as String, style: const TextStyle(fontWeight: FontWeight.bold)),
            subtitle: Padding(
              padding: const EdgeInsets.only(top: 4.0),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(alert['location'] as String, style: const TextStyle(fontWeight: FontWeight.w500, color: Colors.white70)),
                  Text(alert['desc'] as String, style: const TextStyle(fontSize: 12)),
                ],
              ),
            ),
            trailing: Text(alert['severity'] as String, style: TextStyle(color: alert['color'] as Color, fontWeight: FontWeight.bold, fontSize: 12)),
          ),
        );
      },
    );
  }
}

class AlertsPage extends StatelessWidget {
  const AlertsPage({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('All Alerts')),
      body: const Padding(
        padding: EdgeInsets.all(16.0),
        child: AlertsList(),
      ),
    );
  }
}

class SafetyPage extends StatelessWidget {
  const SafetyPage({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Safety Resources')),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: const [
          SafetyCard(
            icon: Icons.landscape,
            title: 'Landslide Signs',
            subtitle: 'New cracks in plaster, tilting trees, or rapid increase in creek water levels.',
          ),
          SafetyCard(
            icon: Icons.warning,
            title: 'Immediate Action',
            subtitle: 'Evacuate immediately if you suspect imminent danger. Do not wait for official warnings.',
          ),
          SafetyCard(
            icon: Icons.phone_in_talk,
            title: 'Emergency Contacts',
            subtitle: 'Police: 100\nFire: 101\nDisaster Mgmt: 1077',
          ),
        ],
      ),
    );
  }
}

class SafetyCard extends StatelessWidget {
  final IconData icon;
  final String title;
  final String subtitle;

  const SafetyCard({super.key, required this.icon, required this.title, required this.subtitle});

  @override
  Widget build(BuildContext context) {
    return Card(
      margin: const EdgeInsets.only(bottom: 16),
      child: ListTile(
        leading: Icon(icon, size: 32, color: Theme.of(context).primaryColor),
        title: Text(title, style: const TextStyle(fontWeight: FontWeight.bold)),
        subtitle: Text(subtitle),
      ),
    );
  }
}
