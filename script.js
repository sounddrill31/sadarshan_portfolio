document.addEventListener('DOMContentLoaded', function () {
    const term = new Terminal({
        cursorBlink: true,
        fontFamily: "'SF Mono', 'Monaco', 'Inconsolata', 'Fira Code', monospace",
        fontSize: 14,
    });

    const fitAddon = new FitAddon.FitAddon();
    term.loadAddon(fitAddon);

    const terminalContainer = document.getElementById('terminal');
    term.open(terminalContainer);

    fitAddon.fit();

    window.addEventListener('resize', () => {
        fitAddon.fit();
    });

    const fileSystem = {
        'home': {
            'welcome.txt': {
                content: 'Welcome to my Electronics Portfolio\n====================================\n\nElectronics Engineer | IoT Developer | Hardware Designer\n\nSpecializing in:\n• Embedded Systems (ESP32, STM32, Arduino)\n• IoT Solutions & Cloud Integration\n• PCB Design & Hardware Development\n• Real-time Systems & Sensor Networks'
            },
            'projects': {
                'iot_weather_station.md': {
                    content: 'Title: IoT Weather Station\nStatus: ACTIVE\nDescription: Real-time weather monitoring system using ESP32 and multiple sensors. Features web dashboard with live data visualization, mobile notifications, and cloud data storage for historical analysis.\nTags: ESP32, React, MongoDB, WebSocket, AWS IoT\nYear: 2024\nLink: #'
                },
                'smart_home_controller.md': {
                    content: 'Title: Smart Home Controller\nStatus: COMPLETED\nDescription: Voice-controlled home automation system with custom PCB design. Integrates lighting, temperature, and security systems with mobile app control and voice commands.\nTags: STM32, Altium, MQTT, Flutter\nYear: 2023\nLink: #'
                },
                'led_matrix_display.md': {
                    content: 'Title: LED Matrix Display\nStatus: DEMO\nDescription: 32x32 RGB LED matrix with custom animations and real-time visualization. Features music visualization, text scrolling, and custom pattern creation interface.\nTags: Arduino, C++, FastLED\nYear: 2023\nLink: #'
                },
                'robotic_arm_controller.md': {
                    content: 'Title: Robotic Arm Controller\nStatus: DEVELOPMENT\nDescription: 6-DOF robotic arm with computer vision integration. Features precise servo control, path planning algorithms, object detection, and pick-and-place automation.\nTags: Raspberry Pi, OpenCV, Python, ROS\nYear: 2024\nLink: #'
                },
                'wireless_sensor_network.md': {
                    content: 'Title: Wireless Sensor Network\nStatus: RESEARCH\nDescription: Low-power mesh network for environmental monitoring using LoRa technology. Covers large areas with minimal infrastructure and battery-powered nodes.\nTags: nRF52, LoRa, FreeRTOS, Mesh\nYear: 2024\nLink: #'
                },
                'rfid_access_control.md': {
                    content: 'Title: RFID Access Control\nStatus: DEPLOYED\nDescription: Secure access control system with database logging and real-time monitoring. Features card management, access logs, and integration with existing security systems.\nTags: ESP8266, MySQL, PHP\nYear: 2022\nLink: #'
                }
            }
        }
    };

    let currentDirectory = fileSystem.home;
    let command = '';

    const prompt = () => {
        command = '';
        term.write('\r\n\x1b[1;32mdarshan@portfolio:~\x1b[0m$ ');
    };

    term.onKey(({ key, domEvent }) => {
        if (domEvent.key === 'Enter') {
            if (command) {
                term.writeln('');
                const [cmd, ...args] = command.trim().split(' ');
                switch (cmd) {
                    case 'ls':
                        let target = currentDirectory;
                        if (args[0]) {
                            const path = args[0].split('/');
                            path.forEach(p => {
                                if (target[p]) {
                                    target = target[p];
                                } else {
                                    term.writeln(`ls: cannot access '${args[0]}': No such file or directory`);
                                    target = null;
                                }
                            });
                        }
                        if (target) {
                            Object.keys(target).forEach(item => {
                                if (typeof target[item] === 'object' && !target[item].content) {
                                    term.writeln(`\x1b[1;34m${item}\x1b[0m`);
                                } else {
                                    term.writeln(item);
                                }
                            });
                        }
                        break;
                    case 'cd':
                        if (args[0] === '..') {
                            currentDirectory = fileSystem.home;
                        } else if (args[0] && currentDirectory[args[0]]) {
                            currentDirectory = currentDirectory[args[0]];
                        } else if (args[0]) {
                            term.writeln(`cd: ${args[0]}: No such file or directory`);
                        }
                        break;
                    case 'cat':
                        if (args[0] && currentDirectory[args[0]]) {
                            term.writeln(currentDirectory[args[0]].content);
                        } else if (args[0]) {
                            term.writeln(`cat: ${args[0]}: No such file or directory`);
                        }
                        break;
                    case 'clear':
                        term.clear();
                        break;
                    default:
                        term.writeln(`zsh: command not found: ${command}`);
                }
            }
            prompt();
        } else if (domEvent.key === 'Backspace') {
            if (command) {
                command = command.slice(0, -1);
                term.write('\b \b');
            }
        } else if (domEvent.key === 'Tab') {
            const suggestions = Object.keys(currentDirectory).filter(item => item.startsWith(command));
            if (suggestions.length === 1) {
                term.write(suggestions[0].substring(command.length));
                command = suggestions[0];
            }
        } else if (!domEvent.altKey && !domEvent.ctrlKey && !domEvent.metaKey) {
            command += key;
            term.write(key);
        }
    });

    function generateBootSequence() {
        return [
            "\x1b[1;32mdarshan@portfolio:~\x1b[0m$ whoami",
            "Darshan Savaliya",
            "",
            "\x1b[1;32mdarshan@portfolio:~\x1b[0m$ cat welcome.txt",
            "Welcome to my Electronics Portfolio",
            "====================================",
            "",
            "Electronics Engineer | IoT Developer | Hardware Designer",
            "",
            "Specializing in:",
            "• Embedded Systems (ESP32, STM32, Arduino)",
            "• IoT Solutions & Cloud Integration",
            "• PCB Design & Hardware Development",
            "• Real-time Systems & Sensor Networks",
            "",
            "\x1b[1;32mdarshan@portfolio:~\x1b[0m$ echo 'Ready to explore projects...'",
            "Ready to explore projects...",
            "",
            ""
        ];
    }

    let currentLineIndex = 0;
    const bootSequence = generateBootSequence();

    function typeLine() {
        if (currentLineIndex < bootSequence.length) {
            const line = bootSequence[currentLineIndex];
            term.writeln(line);
            currentLineIndex++;
            setTimeout(typeLine, 100);
        } else {
            prompt();
        }
    }

    setTimeout(typeLine, 500);

    const darkModeToggle = document.getElementById('dark-mode-toggle');
    const lightTheme = {
        background: '#ffffff',
        foreground: '#000000',
        cursor: '#000000',
    };
    const darkTheme = {
        background: '#121212',
        foreground: '#ffffff',
        cursor: '#ffffff',
    };

    function setTheme(theme) {
        if (theme === 'dark') {
            document.documentElement.setAttribute('data-theme', 'dark');
            term.options.theme = darkTheme;
        } else {
            document.documentElement.removeAttribute('data-theme');
            term.options.theme = lightTheme;
        }
    }

    darkModeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        if (currentTheme === 'dark') {
            localStorage.setItem('theme', 'light');
            setTheme('light');
        } else {
            localStorage.setItem('theme', 'dark');
            setTheme('dark');
        }
    });

    const savedTheme = localStorage.getItem('theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    setTheme(savedTheme);

    // Breadboard animation
    let breadboardWires = [];
    let wireUpdateInterval;
    let wireAnimationId = 0;
    const wireColors = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff'];

    function createBreadboardConnections() {
        const svg = document.querySelector('.connecting-wires');
        if (!svg) return;
        const svgRect = svg.getBoundingClientRect();
        const gridSize = 80;
        const dotSpacing = 40;
        const cols = Math.floor(svgRect.width / gridSize) * 2;
        const rows = Math.floor(svgRect.height / gridSize) * 2;
        const numConnections = 12;
        for (let i = 0; i < numConnections; i++) {
            const startCol = Math.floor(Math.random() * cols);
            const startRow = Math.floor(Math.random() * rows);
            const x1 = (startCol * dotSpacing) + 20;
            const y1 = (startRow * dotSpacing) + 20;
            const maxDistance = 3;
            const endCol = Math.max(0, Math.min(cols - 1, startCol + Math.floor(Math.random() * maxDistance * 2) - maxDistance));
            const endRow = Math.max(0, Math.min(rows - 1, startRow + Math.floor(Math.random() * maxDistance * 2) - maxDistance));
            const x2 = (endCol * dotSpacing) + 20;
            const y2 = (endRow * dotSpacing) + 20;
            if (x1 === x2 && y1 === y2) continue;
            createSingleWire(svg, x1, y1, x2, y2, i * 0.2);
        }
    }

    function createSingleWire(svg, x1, y1, x2, y2, delay = 0) {
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        const dx = x2 - x1;
        const dy = y2 - y1;
        const distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < 50) {
            path.setAttribute('d', `M ${x1},${y1} L ${x2},${y2}`);
        } else {
            const mx = x1 + dx * 0.5 + (Math.random() - 0.5) * 30;
            const my = y1 + dy * 0.5 + (Math.random() - 0.5) * 30;
            path.setAttribute('d', `M ${x1},${y1} Q ${mx},${my} ${x2},${y2}`);
        }
        const color = wireColors[Math.floor(Math.random() * wireColors.length)];
        path.setAttribute('stroke', color);
        path.setAttribute('stroke-width', '2');
        path.setAttribute('fill', 'none');
        path.style.opacity = '0.7';
        path.classList.add('breadboard-wire');
        const length = path.getTotalLength();
        path.style.strokeDasharray = length + ' ' + length;
        path.style.strokeDashoffset = length;
        const animationName = `drawWire-${++wireAnimationId}`;
        path.style.animation = `${animationName} 2s ease-in-out ${delay}s forwards`;
        const style = document.createElement('style');
        style.textContent = `
            @keyframes ${animationName} {
                to {
                    stroke-dashoffset: 0;
                }
            }
        `;
        document.head.appendChild(style);
        svg.appendChild(path);
        breadboardWires.push({ element: path, style: style });
        return path;
    }

    function removeRandomWire() {
        if (breadboardWires.length === 0) return;
        const randomIndex = Math.floor(Math.random() * breadboardWires.length);
        const wire = breadboardWires[randomIndex];
        if (wire.element && wire.element.parentNode) {
            const length = wire.element.getTotalLength();
            wire.element.style.animation = 'none';
            wire.element.style.strokeDasharray = length + ' ' + length;
            wire.element.style.strokeDashoffset = '0';
            wire.element.style.transition = 'stroke-dashoffset 1s ease-in-out';
            wire.element.style.strokeDashoffset = length;
            setTimeout(() => {
                if (wire.element && wire.element.parentNode) {
                    wire.element.parentNode.removeChild(wire.element);
                }
                if (wire.style && wire.style.parentNode) {
                    wire.style.parentNode.removeChild(wire.style);
                }
            }, 1000);
        }
        breadboardWires.splice(randomIndex, 1);
    }

    function addRandomWire() {
        const svg = document.querySelector('.connecting-wires');
        if (!svg) return;
        const svgRect = svg.getBoundingClientRect();
        const gridSize = 80;
        const dotSpacing = 40;
        const cols = Math.floor(svgRect.width / gridSize) * 2;
        const rows = Math.floor(svgRect.height / gridSize) * 2;
        const startCol = Math.floor(Math.random() * cols);
        const startRow = Math.floor(Math.random() * rows);
        const x1 = (startCol * dotSpacing) + 20;
        const y1 = (startRow * dotSpacing) + 20;
        const maxDistance = 3;
        const endCol = Math.max(0, Math.min(cols - 1, startCol + Math.floor(Math.random() * maxDistance * 2) - maxDistance));
        const endRow = Math.max(0, Math.min(rows - 1, startRow + Math.floor(Math.random() * maxDistance * 2) - maxDistance));
        const x2 = (endCol * dotSpacing) + 20;
        const y2 = (endRow * dotSpacing) + 20;
        if (x1 === x2 && y1 === y2) return;
        createSingleWire(svg, x1, y1, x2, y2, 0);
    }

    function startWireUpdates() {
        const maxWires = 15;
        const minWires = 8;
        wireUpdateInterval = setInterval(() => {
            const currentWireCount = breadboardWires.length;
            const shouldAdd = currentWireCount < minWires || (currentWireCount < maxWires && Math.random() > 0.5);
            if (shouldAdd && currentWireCount < maxWires) {
                addRandomWire();
            } else if (currentWireCount > minWires) {
                removeRandomWire();
            }
        }, 2000);
    }

    function stopWireUpdates() {
        if (wireUpdateInterval) {
            clearInterval(wireUpdateInterval);
            wireUpdateInterval = null;
        }
    }

    function removeAllBreadboardWires() {
        breadboardWires.forEach(wire => {
            if (wire.element && wire.element.parentNode) {
                wire.element.parentNode.removeChild(wire.element);
            }
            if (wire.style && wire.style.parentNode) {
                wire.style.parentNode.removeChild(wire.style);
            }
        });
        breadboardWires = [];
    }

    function initializeWires() {
        const svg = document.querySelector('.connecting-wires');
        if (!svg) return;
        createBreadboardConnections();
        startWireUpdates();
    }

    window.addEventListener('resize', () => {
        stopWireUpdates();
        removeAllBreadboardWires();
        const svg = document.querySelector('.connecting-wires');
        if (!svg) return;
        const defs = svg.querySelector('defs');
        svg.innerHTML = '';
        if (defs) svg.appendChild(defs);
        setTimeout(initializeWires, 100);
    });

    window.addEventListener('beforeunload', () => {
        stopWireUpdates();
    });

    if (document.querySelector('.connecting-wires')) {
        initializeWires();
    }
});
