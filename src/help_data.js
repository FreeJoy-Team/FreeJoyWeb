// Auto-extracted 1:1 from FreeJoyConfiguratorQt (pinhelp.cpp, helpcontent.cpp, FreeJoyQt_ru.ts).
// Contains complete EN + RU help texts for all 32 pin types and all feature topics.

export const PIN_HELP_STRINGS = {
  "b6Warn": {
    "en": "B6 supplies the sensor clock. Choose another pin for CS.",
    "ru": "B6 нужен для генератора тактового сигнала датчика. Выберите другой пин для CS."
  },
  "separatePower": {
    "en": "Signal lines only. Connect power separately.",
    "ru": "Показаны только сигналы. Питание подключите отдельно."
  }
};

export const PIN_HELP = {
  "0": {
    "en": {
      "meaning": "FreeJoy has no function assigned to this pin.",
      "next": "Open the list and hover over a function to see its wiring before you select it."
    },
    "ru": {
      "meaning": "Контакту не назначена функция.",
      "next": "Откройте список и наведите курсор на функцию, чтобы увидеть схему до выбора."
    }
  },
  "1": {
    "en": {
      "meaning": "A button or switch is active when it connects the pin to ground (GND).",
      "next": "In Button Config, press the button to find its physical number and assign a logical button."
    },
    "ru": {
      "meaning": "Кнопка или тумблер срабатывает при замыкании контакта на землю (GND).",
      "next": "На вкладке «Кнопки» нажмите кнопку, чтобы узнать её физический номер. Укажите его у нужной логической кнопки."
    }
  },
  "2": {
    "en": {
      "meaning": "A button or switch is active when it connects the pin to 3.3 V. Use the 3.3 V terminal, never 5 V.",
      "next": "In Button Config, press the button to find its physical number and assign a logical button."
    },
    "ru": {
      "meaning": "Кнопка или тумблер срабатывает при замыкании на плюс питания. Используйте контакт 3,3 В. Не подавайте 5 В.",
      "next": "На вкладке «Кнопки» нажмите кнопку, чтобы узнать её физический номер. Укажите его у нужной логической кнопки."
    }
  },
  "3": {
    "en": {
      "meaning": "One row connects to several columns through separate buttons. Two rows and three columns give six buttons.",
      "next": "Assign a column (COL) on another pin. Fit one diode per button with the band facing the row (ROW)."
    },
    "ru": {
      "meaning": "К одной строке через разные кнопки подключают несколько столбцов. Две строки и три столбца дают шесть кнопок.",
      "next": "Назначьте другому пину столбец (COL). У каждой кнопки поставьте диод полоской к строке (ROW)."
    }
  },
  "4": {
    "en": {
      "meaning": "A column connects one button in each row. Each row and column pair identifies one physical button.",
      "next": "Assign a row (ROW) on another pin. Point the diode band towards the row to prevent false presses."
    },
    "ru": {
      "meaning": "Столбец объединяет по кнопке из каждой строки. Каждая пара «строка и столбец» задаёт одну физическую кнопку.",
      "next": "Назначьте другому пину строку (ROW). Чтобы избежать ложных нажатий, ставьте диоды полоской к строке."
    }
  },
  "5": {
    "en": {
      "meaning": "Reads a voltage from 0 to 3.3 V as an axis position. Connect the middle terminal of a 10 kΩ potentiometer to this pin.",
      "next": "In Axes Config, select this pin as the source and calibrate the full travel."
    },
    "ru": {
      "meaning": "Напряжение от 0 до 3,3 В задаёт положение оси. Подключите к этому пину средний вывод потенциометра на 10 кОм.",
      "next": "На вкладке «Оси» выберите этот пин как источник и откалибруйте ось по всему ходу."
    }
  },
  "6": {
    "en": {
      "meaning": "A8 and A9 read the two signals of one fast encoder. For open-collector outputs, pull each line up to 3.3 V through 10 kΩ.",
      "next": "Assign both pins. In Axes Config, select encoder 0. This encoder works only as an axis."
    },
    "ru": {
      "meaning": "A8 и A9 считывают два канала одного быстрого энкодера. Для выходов с открытым коллектором подтяните каждый к 3,3 В через 10 кОм.",
      "next": "Назначьте оба пина. На вкладке «Оси» выберите энкодер № 0. Он работает только как источник оси."
    }
  },
  "7": {
    "en": {
      "meaning": "B3 sets the timing for SPI transfers. Connect it to SCK or CLK on each SPI device.",
      "next": "Start by selecting a device-specific CS pin. FreeJoy assigns the shared SPI lines automatically."
    },
    "ru": {
      "meaning": "B3 задаёт такт передачи данных по SPI. Соедините его с SCK или CLK каждого устройства SPI.",
      "next": "Сначала назначьте пин CS для нужной модели устройства. Общие линии SPI конфигуратор назначит автоматически."
    }
  },
  "8": {
    "en": {
      "meaning": "B5 sends commands over SPI. Connect to MOSI, SDI or DIN on the module.",
      "next": "For TLE501x sensors, use B5 for DATA. The MCP3201 needs no MOSI wire."
    },
    "ru": {
      "meaning": "B5 передаёт команды по SPI. Соедините его со входом MOSI, SDI или DIN модуля.",
      "next": "Для TLE501x подключите DATA к B5. Для MCP3201 провод MOSI не нужен."
    }
  },
  "9": {
    "en": {
      "meaning": "B4 receives measurements from an SPI device. Connect to MISO, SDO or DOUT on the module.",
      "next": "TLE501x sensors use B5 for both directions. Leave B4 out of their data connection."
    },
    "ru": {
      "meaning": "B4 принимает показания по SPI. Подключите к нему выход MISO, SDO или DOUT модуля.",
      "next": "У TLE501x данные идут в обе стороны по B5. Подключать их линию данных к B4 не нужно."
    }
  },
  "10": {
    "en": {
      "meaning": "B6 supplies a 4 MHz clock to TLE5010 and TLE5011 sensors. It runs the sensor independently of the SPI clock on B3.",
      "next": "Connect CLK/GEN on all TLE5011 modules to B6. Give each sensor a separate CS pin."
    },
    "ru": {
      "meaning": "B6 подаёт на TLE5010 и TLE5011 тактовый сигнал 4 МГц. Он нужен для работы самого датчика. Линия B3 задаёт такт обмена по SPI.",
      "next": "Соедините CLK/GEN всех модулей TLE5011 с B6. Каждому датчику назначьте отдельный CS."
    }
  },
  "11": {
    "en": {
      "meaning": "Selects one TLE5010 or TLE5011 angle sensor. Each needs its own CS. B3, B5 and the B6 clock are shared.",
      "next": "Pull the shared DATA line up to 3.3 V with one 1 kΩ resistor. Select the sensor in Axes Config."
    },
    "ru": {
      "meaning": "Выбирает один датчик угла TLE5010 или TLE5011. Каждому нужен свой CS. Линии B3, B5 и генератор B6 общие.",
      "next": "Подтяните общую линию DATA к 3,3 В одним резистором 1 кОм. Выберите датчик на вкладке «Оси»."
    }
  },
  "12": {
    "en": {
      "meaning": "Selects one TLE5012B angle sensor. B3 carries the clock. B5 sends commands and reads the measured angle.",
      "next": "Pull the shared DATA line up to 3.3 V with one 1 kΩ resistor. Select the sensor in Axes Config."
    },
    "ru": {
      "meaning": "Выбирает один датчик угла TLE5012B. По B3 идёт тактовый сигнал, по B5 — команды и показания угла.",
      "next": "Подтяните общую линию DATA к 3,3 В одним резистором 1 кОм. Выберите датчик на вкладке «Оси»."
    }
  },
  "13": {
    "en": {
      "meaning": "Selects a single-channel external ADC. Its digital output goes to B4. The MCP3201 has no DIN input.",
      "next": "Connect the analog signal to the converter. Select this CS pin as the axis source in Axes Config."
    },
    "ru": {
      "meaning": "Выбирает одноканальный внешний АЦП. Данные идут с DOUT на B4. У MCP3201 нет входа DIN.",
      "next": "Подайте аналоговый сигнал на АЦП. На вкладке «Оси» выберите пин CS как источник оси."
    }
  },
  "14": {
    "en": {
      "meaning": "Selects an external ADC for two analog inputs. Both channels share this CS pin.",
      "next": "In Axes Config, select the CS pin and the converter channel wired to your sensor."
    },
    "ru": {
      "meaning": "Выбирает внешний АЦП на два аналоговых входа. У обоих каналов общий CS.",
      "next": "На вкладке «Оси» выберите пин CS и тот канал АЦП, к которому подключён датчик."
    }
  },
  "15": {
    "en": {
      "meaning": "Selects a four-channel external ADC. It can read four potentiometers over one SPI bus.",
      "next": "In Axes Config, select the CS pin and the converter channel wired to your sensor."
    },
    "ru": {
      "meaning": "Выбирает четырёхканальный внешний АЦП. С ним одна шина SPI позволяет опрашивать четыре потенциометра.",
      "next": "На вкладке «Оси» выберите пин CS и тот канал АЦП, к которому подключён датчик."
    }
  },
  "16": {
    "en": {
      "meaning": "Selects an eight-channel external ADC. Place it close to the analog sensors to shorten their signal wires.",
      "next": "In Axes Config, select the CS pin and the converter channel wired to your sensor."
    },
    "ru": {
      "meaning": "Выбирает восьмиканальный внешний АЦП. Разместите его рядом с датчиками, чтобы сократить длину аналоговых проводов.",
      "next": "На вкладке «Оси» выберите пин CS и тот канал АЦП, к которому подключён датчик."
    }
  },
  "17": {
    "en": {
      "meaning": "Selects one MLX90393 magnetic sensor in SPI mode. It measures the magnetic field along X, Y and Z.",
      "next": "In Axes Config, choose this CS pin and the measurement channel for each axis."
    },
    "ru": {
      "meaning": "Выбирает один магнитный датчик MLX90393 в режиме SPI. Он измеряет поле по трём направлениям X, Y и Z.",
      "next": "Для каждой оси на вкладке «Оси» выберите этот пин CS и нужный канал измерения."
    }
  },
  "18": {
    "en": {
      "meaning": "Selects an AS5048A angle sensor. It reads the rotation of a magnet over SPI. Connect CS to CSn on the sensor.",
      "next": "Give each sensor its own CS. Select this pin as the source in Axes Config."
    },
    "ru": {
      "meaning": "Выбирает датчик угла AS5048A. Он передаёт угол поворота магнита по SPI. Соедините этот пин с CSn датчика.",
      "next": "Каждому датчику назначьте отдельный CS. Выберите этот пин как источник на вкладке «Оси»."
    }
  },
  "19": {
    "en": {
      "meaning": "LATCH captures the state of all eight inputs at once. Connect to SH/LD on a 74HC165 or PAR/SER on a CD4021.",
      "next": "Also assign CLK and DATA. In Shift Registers, select the chip and set the button count."
    },
    "ru": {
      "meaning": "LATCH одновременно фиксирует состояние восьми входов. Подключите к SH/LD у 74HC165 или к PAR/SER у CD4021.",
      "next": "Назначьте также CLK и DATA. На вкладке «Регистры» выберите микросхему и укажите число кнопок."
    }
  },
  "20": {
    "en": {
      "meaning": "DATA reads the buttons in sequence. Connect to output QH on a 74HC165 or Q8 on a CD4021.",
      "next": "Use a separate DATA pin for each chain. Two registers in one chain provide 16 inputs."
    },
    "ru": {
      "meaning": "По линии DATA контроллер по очереди читает состояния кнопок. Подключите её к выходу QH у 74HC165 или Q8 у CD4021.",
      "next": "Для каждой цепочки нужен свой пин DATA. Два регистра в одной цепочке дают 16 входов."
    }
  },
  "21": {
    "en": {
      "meaning": "Controls LED brightness by varying the pulse width. A8, B0, B1 and B4 support PWM. A8 is unavailable with SPI.",
      "next": "Set brightness in LED/PWM. Use a current-limiting resistor for an indicator or a driver for power LEDs."
    },
    "ru": {
      "meaning": "Яркость меняется за счёт длительности импульсов. ШИМ доступна на A8, B0, B1 и B4. При работе SPI пин A8 для ШИМ недоступен.",
      "next": "Задайте яркость в «Светодиоды/ШИМ». Для индикатора нужен ограничительный резистор, для мощных светодиодов — драйвер."
    }
  },
  "22": {
    "en": {
      "meaning": "One indicator follows a logical button. Connect its anode (+) to the pin and its cathode (−) to GND through a resistor.",
      "next": "Choose R to limit the LED current. In LED/PWM, select the button that controls it."
    },
    "ru": {
      "meaning": "Индикатор показывает состояние логической кнопки. Подключите анод (+) к пину, а катод (−) через резистор к GND.",
      "next": "Подберите резистор R для ограничения тока. На вкладке «Светодиоды/ШИМ» выберите управляющую кнопку."
    }
  },
  "23": {
    "en": {
      "meaning": "A row supplies the anodes (+) of several LEDs. Each cathode (−) goes to a different column (COL).",
      "next": "Use a resistor per column. Keep the total row current within 20 mA."
    },
    "ru": {
      "meaning": "Строка объединяет аноды (+) нескольких светодиодов. Каждый катод (−) идёт к отдельному столбцу (COL).",
      "next": "Установите резистор на каждый столбец. Суммарный ток строки не должен превышать 20 мА."
    }
  },
  "24": {
    "en": {
      "meaning": "A column connects the cathodes (−) of LEDs from different rows. Connect the anodes (+) to row pins (ROW).",
      "next": "Use a resistor per column. Keep the total row current within 20 mA."
    },
    "ru": {
      "meaning": "Столбец объединяет катоды (−) светодиодов из разных строк. Подключите аноды (+) к выводам строк (ROW).",
      "next": "Установите резистор на каждый столбец. Суммарный ток строки не должен превышать 20 мА."
    }
  },
  "25": {
    "en": {
      "meaning": "B10 supplies the shared I²C clock for AS5600 sensors and ADS1115 converters. B11 carries the data.",
      "next": "Assigning one line also assigns the other. In Axes Config, choose the I²C device and channel."
    },
    "ru": {
      "meaning": "B10 задаёт общий такт шины I²C для датчика AS5600 и АЦП ADS1115. Данные идут по B11.",
      "next": "Вторая линия назначится автоматически. На вкладке «Оси» выберите устройство I²C и канал."
    }
  },
  "26": {
    "en": {
      "meaning": "B11 exchanges data with I²C devices. Connect all SDA pins together and all SCL pins to B10.",
      "next": "Each device needs a unique address. Use one AS5600 and up to four ADS1115 modules with different ADDR settings."
    },
    "ru": {
      "meaning": "B11 передаёт и принимает данные I²C. Соедините все SDA с B11, а все SCL с B10.",
      "next": "Адреса должны различаться. Можно подключить один AS5600 и до четырёх ADS1115 с разными настройками ADDR."
    }
  },
  "27": {
    "en": {
      "meaning": "Selects one MLX90363 magnetic position sensor. B5 sends commands and B4 receives measurements.",
      "next": "Give each sensor its own CS. Select this pin as the source in Axes Config."
    },
    "ru": {
      "meaning": "Выбирает один магнитный датчик положения MLX90363. По B5 идут команды, по B4 возвращаются показания.",
      "next": "Каждому датчику назначьте отдельный CS. Выберите этот пин как источник на вкладке «Оси»."
    }
  },
  "28": {
    "en": {
      "meaning": "Each clock pulse shifts the next button state onto DATA. Connect to CLK on a 74HC165 or CLOCK on a CD4021.",
      "next": "Several chains can share CLK. Assign LATCH and DATA as well, then open Shift Registers."
    },
    "ru": {
      "meaning": "Каждый импульс CLK сдвигает на выход DATA состояние следующей кнопки. У CD4021 эта линия называется CLOCK.",
      "next": "Несколько цепочек могут использовать общий CLK. Назначьте LATCH и DATA, затем откройте «Регистры»."
    }
  },
  "29": {
    "en": {
      "meaning": "A10 sends colors to a WS2812B strip. Connect DIN on the first LED. Its DOUT feeds the next DIN.",
      "next": "Set the count and effect in LED/PWM. A10 needs A8 free of PWM and fast encoder functions."
    },
    "ru": {
      "meaning": "A10 передаёт цвета ленте WS2812B. Подключите DIN первого светодиода. Его DOUT соедините с DIN следующего.",
      "next": "Задайте число светодиодов и эффект в «Светодиоды/ШИМ». Для работы A10 отключите ШИМ и быстрый энкодер на A8."
    }
  },
  "30": {
    "en": {
      "meaning": "A10 controls a chain of PL9823 LEDs. Connect A10 to the first DIN, then each DOUT to the next DIN.",
      "next": "Set the count and effect in LED/PWM. A10 needs A8 free of PWM and fast encoder functions."
    },
    "ru": {
      "meaning": "A10 управляет цепочкой PL9823. Подключите A10 к первому DIN, затем каждый DOUT к DIN следующего светодиода.",
      "next": "Задайте число светодиодов и эффект в «Светодиоды/ШИМ». Для работы A10 отключите ШИМ и быстрый энкодер на A8."
    }
  },
  "31": {
    "en": {
      "meaning": "A9 sends joystick data to a Bluetooth adapter. With FreeJoyBluetooth on an ESP32-C3, connect TX to GPIO20 (RX).",
      "next": "Connect both grounds. Use USB to change the FreeJoy configuration."
    },
    "ru": {
      "meaning": "A9 передаёт данные джойстика Bluetooth-адаптеру. Для ESP32-C3 с прошивкой FreeJoyBluetooth соедините TX с GPIO20 (RX).",
      "next": "Соедините GND обеих плат. Для изменения конфигурации FreeJoy используйте USB."
    }
  }
};

export const TOPIC_HELP = {
  "Physical": {
    "diagram": "Mapping",
    "en": {
      "title": "Physical buttons",
      "meaning": "Each circle represents a switch, a register input or an axis zone.",
      "next": "Press a button on the controller. Enter the highlighted number in a logical row."
    },
    "ru": {
      "title": "Физические кнопки",
      "meaning": "Каждый кружок соответствует контакту, входу регистра или зоне оси.",
      "next": "Нажмите кнопку на контроллере. Впишите подсвеченный номер в строку логической кнопки."
    }
  },
  "Logical": {
    "diagram": "Mapping",
    "en": {
      "title": "Logical buttons",
      "meaning": "Each row defines how one controller input behaves in the game.",
      "next": "Assign a physical number and a function. Write the settings and check which rows light up."
    },
    "ru": {
      "title": "Логические кнопки",
      "meaning": "Каждая строка задаёт, как игра будет реагировать на действие с контроллером.",
      "next": "Укажите физический номер и функцию. Запишите настройки и проверьте, какие строки загораются."
    }
  },
  "Input": {
    "diagram": "Mapping",
    "en": {
      "title": "Physical input",
      "meaning": "Connects this row to a numbered input. Zero clears the link.",
      "next": "Use the same input in several rows to give one switch different actions."
    },
    "ru": {
      "title": "Номер физической кнопки",
      "meaning": "Связывает строку с физическим входом. Ноль убирает привязку.",
      "next": "Чтобы один переключатель выполнял разные действия, укажите его номер в нескольких строках."
    }
  },
  "Auto": {
    "diagram": "Mapping",
    "en": {
      "title": "Learn a button",
      "meaning": "Fills in the input number when you press a physical button.",
      "next": "Enable this option, click the physical number field in the desired row and press the button."
    },
    "ru": {
      "title": "Автоназначение",
      "meaning": "Программа подставит номер входа по нажатию физической кнопки.",
      "next": "Включите опцию, щёлкните по полю физического номера в нужной строке и нажмите кнопку на контроллере."
    }
  },
  "Disable": {
    "diagram": null,
    "en": {
      "title": "Hide from the game",
      "meaning": "Suppresses this logical button in the joystick report.",
      "next": "Use it for a modifier that should only control other functions."
    },
    "ru": {
      "title": "Скрыть от игры",
      "meaning": "Исключает эту логическую кнопку из отчёта джойстика.",
      "next": "Удобно для модификатора, который нужен только для управления другими функциями."
    }
  },
  "Invert": {
    "diagram": "Inverse",
    "en": {
      "title": "Invert input",
      "meaning": "Swaps the pressed and released states.",
      "next": "Enable this for a normally closed switch that looks pressed at rest."
    },
    "ru": {
      "title": "Инверсия входа",
      "meaning": "Меняет местами состояния «нажато» и «отпущено».",
      "next": "Включите для нормально замкнутого контакта, который в покое выглядит нажатым."
    }
  },
  "ShiftKey": {
    "diagram": "Shift",
    "en": {
      "title": "Shift modifier",
      "meaning": "A logical button activates an extra layer of assignments.",
      "next": "Enter its logical number here. Choose this Shift in the rows that should work on that layer."
    },
    "ru": {
      "title": "Модификатор Shift",
      "meaning": "Логическая кнопка включает дополнительный набор назначений.",
      "next": "Укажите здесь её логический номер. Выберите этот Shift в строках, которые должны работать в таком режиме."
    }
  },
  "Shift": {
    "diagram": "Shift",
    "en": {
      "title": "Shift layer",
      "meaning": "This row only works while its assigned modifier is active.",
      "next": "Give one input two rows, one with Shift 1 and one with a dash. The dash is the base action."
    },
    "ru": {
      "title": "Режим Shift",
      "meaning": "Строка с модификатором действует, пока он активен.",
      "next": "Назначьте одному входу две строки, одну с Shift 1 и одну с прочерком. Прочерк задаёт основное действие."
    }
  },
  "Delay": {
    "diagram": "Delay",
    "en": {
      "title": "Delay timer",
      "meaning": "Waits before activating this logical button.",
      "next": "Select a timer and set its duration below. A dash uses the default timing."
    },
    "ru": {
      "title": "Задержка срабатывания",
      "meaning": "Задаёт паузу перед активацией логической кнопки.",
      "next": "Выберите таймер и задайте его длительность внизу. Прочерк оставляет штатное поведение."
    }
  },
  "Press": {
    "diagram": "Pulse",
    "en": {
      "title": "Press timer",
      "meaning": "Sets how long the logical press lasts for a pulse action.",
      "next": "Try a longer pulse if a game misses brief switch changes."
    },
    "ru": {
      "title": "Длительность нажатия",
      "meaning": "Задаёт длительность импульса для функций с кратким нажатием.",
      "next": "Увеличьте время, если игра пропускает короткие переключения."
    }
  },
  "Timers": {
    "diagram": "Delay",
    "en": {
      "title": "Shared button timers",
      "meaning": "Each of the three durations can be used for a delay or a press.",
      "next": "Changing a timer affects every row that uses its number."
    },
    "ru": {
      "title": "Общие таймеры кнопок",
      "meaning": "Любой из трёх интервалов можно выбрать для задержки или длительности нажатия.",
      "next": "Изменение таймера затронет все строки с его номером."
    }
  },
  "Debounce": {
    "diagram": "Debounce",
    "en": {
      "title": "Contact bounce",
      "meaning": "Filters brief contact changes that can cause several presses instead of one.",
      "next": "Raise the time gradually if a single click registers twice. Too much can hide quick taps."
    },
    "ru": {
      "title": "Дребезг контактов",
      "meaning": "Фильтр отсекает быстрые изменения сигнала, из-за которых одно нажатие срабатывает несколько раз.",
      "next": "При двойных срабатываниях понемногу увеличивайте время. Слишком большое значение скроет быстрые нажатия."
    }
  },
  "ZoneDelay": {
    "diagram": "Zones",
    "en": {
      "title": "Axis button debounce",
      "meaning": "Filters short crossings of the boundary between two axis zones.",
      "next": "Increase the time if a stationary lever repeatedly triggers a button."
    },
    "ru": {
      "title": "Фильтр кнопок от осей",
      "meaning": "Отсекает краткие переходы через границу между зонами оси.",
      "next": "Увеличьте время, если неподвижный рычаг у границы вызывает повторные нажатия."
    }
  },
  "EncoderPress": {
    "diagram": "Pulse",
    "en": {
      "title": "Encoder press time",
      "meaning": "Defines the length of the button pulse generated by turning a slow encoder.",
      "next": "Increase it for missed presses. Reduce it if fast clicks merge."
    },
    "ru": {
      "title": "Нажатие от энкодера",
      "meaning": "Задаёт длительность импульса кнопки при повороте медленного энкодера.",
      "next": "Увеличьте время при пропусках. Уменьшите, если при быстром вращении нажатия сливаются."
    }
  },
  "Polling": {
    "diagram": null,
    "en": {
      "title": "Polling interval",
      "meaning": "Sets the time between input scans. Smaller intervals leave less time for other inputs.",
      "next": "Keep the defaults first. If the encoder skips steps, test one interval change at a time."
    },
    "ru": {
      "title": "Интервал опроса",
      "meaning": "Задаёт паузу между опросами входов. Частый опрос оставляет меньше времени для остальных входов.",
      "next": "Начните со штатных значений. Если энкодер пропускает шаги, меняйте по одному интервалу за раз."
    }
  },
  "Action": {
    "diagram": "Normal",
    "en": {
      "title": "Button function",
      "meaning": "Converts physical input into a hold, toggle, pulse or special action.",
      "next": "Hover over the options to compare them before selecting one."
    },
    "ru": {
      "title": "Функция кнопки",
      "meaning": "Определяет реакцию на входной сигнал, например удержание, переключение или импульс.",
      "next": "Откройте список и наведите курсор на вариант, чтобы узнать, как он работает."
    }
  },
  "Normal": {
    "diagram": "Normal",
    "en": {
      "title": "Momentary button",
      "meaning": "The logical button follows the physical contact with the default timers.",
      "next": "Use for actions that should last while the button is held, such as push-to-talk."
    },
    "ru": {
      "title": "Обычная кнопка",
      "meaning": "При штатных таймерах логическая кнопка повторяет состояние физической.",
      "next": "Подходит для действий с удержанием, например передачи голоса в игре."
    }
  },
  "Toggle": {
    "diagram": "Toggle",
    "en": {
      "title": "Toggle",
      "meaning": "One press turns the action on. The next press turns it off.",
      "next": "Use a spring-loaded button to control a latched function such as lights."
    },
    "ru": {
      "title": "Кнопка с фиксацией",
      "meaning": "Первое нажатие включает действие, второе выключает.",
      "next": "Так обычной кнопкой без фиксации можно включать и выключать свет."
    }
  },
  "Both": {
    "diagram": "Both",
    "en": {
      "title": "Pulse on both edges",
      "meaning": "Generates a short press when a switch closes and another when it opens.",
      "next": "Use when the game has one toggle command for both positions."
    },
    "ru": {
      "title": "Импульс при каждом переключении",
      "meaning": "Замыкание и размыкание тумблера дают по одному короткому нажатию.",
      "next": "Подходит, если в игре одна команда переключает оба состояния."
    }
  },
  "On": {
    "diagram": "On",
    "en": {
      "title": "Pulse on closing",
      "meaning": "Generates a single press when a switch closes.",
      "next": "For separate on and off commands, assign the same input to a second row with OFF."
    },
    "ru": {
      "title": "Импульс при замыкании",
      "meaning": "При замыкании тумблера возникает одно нажатие.",
      "next": "Если в игре есть отдельная команда выключения, назначьте тот же вход второй строке с OFF."
    }
  },
  "Off": {
    "diagram": "Off",
    "en": {
      "title": "Pulse on opening",
      "meaning": "Generates a single press when a switch opens.",
      "next": "Pair this row with ON on the same input to send two distinct commands."
    },
    "ru": {
      "title": "Импульс при размыкании",
      "meaning": "При размыкании тумблера возникает одно нажатие.",
      "next": "Добавьте строку с ON на том же входе, чтобы отправлять две разные команды."
    }
  },
  "Pov": {
    "diagram": "Pov",
    "en": {
      "title": "Hat direction",
      "meaning": "Sends one direction of a joystick hat. The POV number identifies the hat.",
      "next": "Assign the other directions to separate inputs with the same POV number."
    },
    "ru": {
      "title": "Направление хатки",
      "meaning": "Передаёт одно направление многопозиционного переключателя. Номер POV определяет хатку.",
      "next": "Назначьте остальным направлениям отдельные входы с тем же номером POV."
    }
  },
  "PovCenter": {
    "diagram": "Pov",
    "en": {
      "title": "Hat push",
      "meaning": "Handles the centre contact of a hat that also clicks during directional movement.",
      "next": "Use the same POV number as the directions. Test a straight press and a tilt separately."
    },
    "ru": {
      "title": "Центральная кнопка хатки",
      "meaning": "Обрабатывает центральный контакт хатки, который может замыкаться и при наклоне.",
      "next": "Укажите тот же номер POV, что у направлений. Проверьте отдельно нажатие по центру и наклон."
    }
  },
  "EncoderPair": {
    "diagram": "Encoder",
    "en": {
      "title": "Encoder channels",
      "meaning": "Two switch inputs form a rotary encoder. The signal order determines the direction.",
      "next": "Assign A and B to two logical rows. Check the pair in Encoders and assign the push switch separately."
    },
    "ru": {
      "title": "Каналы энкодера",
      "meaning": "Два контакта образуют поворотный энкодер. Порядок сигналов задаёт направление вращения.",
      "next": "Назначьте A и B двум логическим строкам. Проверьте пару во вкладке энкодеров. Кнопку на валу назначьте отдельно."
    }
  },
  "Radio": {
    "diagram": "Radio",
    "en": {
      "title": "Exclusive group",
      "meaning": "Pressing one button keeps it active and releases the previous button in the same group.",
      "next": "Give several inputs the same group number to select one mode at a time."
    },
    "ru": {
      "title": "Взаимоисключающие кнопки",
      "meaning": "Нажатая кнопка остаётся активной и отпускает предыдущую кнопку той же группы.",
      "next": "Задайте нескольким входам один номер группы для выбора одного режима из нескольких."
    }
  },
  "CycleHold": {
    "diagram": "Cycle",
    "en": {
      "title": "Cycle and hold",
      "meaning": "Each press advances to the next logical button and keeps it active.",
      "next": "Assign the same physical input and this function to each row in the sequence."
    },
    "ru": {
      "title": "Перебор с фиксацией",
      "meaning": "Каждый раз включается следующая логическая кнопка. Она остаётся нажатой до нового переключения.",
      "next": "Укажите одинаковый физический вход и эту функцию во всех строках последовательности."
    }
  },
  "CyclePulse": {
    "diagram": "Cycle",
    "en": {
      "title": "Cycle and pulse",
      "meaning": "Each press briefly activates the next logical button in the sequence.",
      "next": "Use several rows with the same physical number to cycle through game commands."
    },
    "ru": {
      "title": "Перебор с импульсом",
      "meaning": "Каждое нажатие кратковременно включает следующую логическую кнопку по очереди.",
      "next": "Задайте нескольким строкам один физический номер, чтобы по кругу выполнять команды игры."
    }
  },
  "Source": {
    "diagram": "Axis",
    "en": {
      "title": "Axis source",
      "meaning": "Links a sensor to this game axis. Analog inputs use the signal pin, SPI sensors use CS.",
      "next": "Missing a source? Assign its pin first, then select the channel in extended settings."
    },
    "ru": {
      "title": "Источник оси",
      "meaning": "Связывает датчик с осью в игре. Для аналогового входа выбирают сигнальный пин, для SPI — пин CS.",
      "next": "Если источника нет, сначала назначьте пин. Канал выбирается в расширенных настройках."
    }
  },
  "EncoderAxis": {
    "diagram": "Encoder",
    "en": {
      "title": "Encoder as an axis",
      "meaning": "Turns rotation into axis movement.",
      "next": "In extended settings use 0 for the fast encoder or 1–15 for a slow encoder."
    },
    "ru": {
      "title": "Ось от энкодера",
      "meaning": "Преобразует поворот энкодера в перемещение оси.",
      "next": "В расширенных настройках укажите 0 для быстрого энкодера или 1–15 для медленного."
    }
  },
  "HideAxis": {
    "diagram": null,
    "en": {
      "title": "Hidden axes",
      "meaning": "Hides selected rows in the editor. Game output stays unchanged.",
      "next": "Clear the check mark to edit a hidden axis again."
    },
    "ru": {
      "title": "Скрытые оси",
      "meaning": "Прячет выбранные строки в редакторе. Вывод в игру сохраняется.",
      "next": "Снимите отметку, чтобы снова настроить скрытую ось."
    }
  },
  "Output": {
    "diagram": "Axis",
    "en": {
      "title": "Axis output",
      "meaning": "Reports this axis to the game.",
      "next": "Turn off unused axes. An axis can still trigger buttons with its output off."
    },
    "ru": {
      "title": "Вывод оси",
      "meaning": "Передаёт значение оси в игру.",
      "next": "Отключите лишние оси. Кнопки от оси могут работать и при выключенном выводе."
    }
  },
  "Reverse": {
    "diagram": "Reverse",
    "en": {
      "title": "Reverse travel",
      "meaning": "Swaps the minimum and maximum of the output.",
      "next": "Use if moving the lever forward moves the game axis backwards."
    },
    "ru": {
      "title": "Инверсия оси",
      "meaning": "Меняет местами минимум и максимум выходного сигнала.",
      "next": "Включите, если при движении рычага вперёд ось в игре идёт назад."
    }
  },
  "Calibrate": {
    "diagram": "Range",
    "en": {
      "title": "Calibration",
      "meaning": "Measures the travel of this axis. Write the source assignment to the controller first.",
      "next": "Start, move to both stops and stop calibration. Set the centre if needed and write the result."
    },
    "ru": {
      "title": "Калибровка",
      "meaning": "Измеряет ход оси. Сначала запишите выбранный источник на контроллер.",
      "next": "Запустите калибровку, дойдите до обоих упоров и остановите её. При необходимости задайте центр и запишите результат."
    }
  },
  "Endpoints": {
    "diagram": "Range",
    "en": {
      "title": "Travel limits",
      "meaning": "These raw readings correspond to the ends of the game axis.",
      "next": "Check both stops against Raw. Move a limit inward slightly if full travel is hard to reach."
    },
    "ru": {
      "title": "Границы хода",
      "meaning": "Эти показания датчика соответствуют крайним положениям оси в игре.",
      "next": "Сверьте оба упора с показаниями датчика. Если край недостижим, слегка сдвиньте границу внутрь."
    }
  },
  "Center": {
    "diagram": "Range",
    "en": {
      "title": "Axis centre",
      "meaning": "A separate neutral point allows unequal travel on either side.",
      "next": "Enable for a self-centring stick. Leave off for a throttle without a centre detent."
    },
    "ru": {
      "title": "Центр оси",
      "meaning": "Отдельная нейтральная точка позволяет учесть разный ход влево и вправо.",
      "next": "Включите для ручки с возвратом в центр. Для рычага газа без центра оставьте выключенным."
    }
  },
  "SetCenter": {
    "diagram": "Range",
    "en": {
      "title": "Capture centre",
      "meaning": "Uses the current raw reading as neutral and enables centring.",
      "next": "Release the stick, wait for it to settle and click once."
    },
    "ru": {
      "title": "Задать центр",
      "meaning": "Принимает текущее показание датчика за нейтраль и включает режим с центром.",
      "next": "Отпустите ручку, дождитесь остановки и нажмите один раз."
    }
  },
  "ResetCal": {
    "diagram": null,
    "en": {
      "title": "Reset calibration",
      "meaning": "Restores the full input range for this axis.",
      "next": "Calibrate again after changing the sensor or mechanical stops."
    },
    "ru": {
      "title": "Сброс калибровки",
      "meaning": "Возвращает полный входной диапазон этой оси.",
      "next": "После замены датчика или изменения упоров выполните калибровку заново."
    }
  },
  "Monitor": {
    "diagram": "Axis",
    "en": {
      "title": "Raw and output",
      "meaning": "Raw shows the sensor reading. Out shows the processed axis value from the controller.",
      "next": "Write the settings, then compare both bars while moving the lever."
    },
    "ru": {
      "title": "Вход и выход",
      "meaning": "Raw показывает сигнал датчика, Out — значение оси после обработки контроллером.",
      "next": "Запишите настройки и сравните обе шкалы при движении рычага."
    }
  },
  "Zones": {
    "diagram": "Zones",
    "en": {
      "title": "Buttons from an axis",
      "meaning": "Each interval between handles acts as a physical button. An axis supports up to 12.",
      "next": "Set the count, drag the boundaries and assign the new inputs in Button Config."
    },
    "ru": {
      "title": "Кнопки от оси",
      "meaning": "Каждый участок между ползунками работает как физическая кнопка. На одной оси их может быть до 12.",
      "next": "Задайте количество, передвиньте границы и назначьте новые входы в настройках кнопок."
    }
  },
  "Extended": {
    "diagram": null,
    "en": {
      "title": "Extended settings",
      "meaning": "Shows channel selection, filtering, axis mixing and button controls.",
      "next": "Expand the row to fine-tune the axis. Collapsing keeps your values."
    },
    "ru": {
      "title": "Расширенные настройки",
      "meaning": "Открывает выбор канала, фильтры, объединение осей и управление кнопками.",
      "next": "Разверните строку для точной настройки. При сворачивании значения сохраняются."
    }
  },
  "Channel": {
    "diagram": null,
    "en": {
      "title": "Channel or encoder",
      "meaning": "Selects an input on a multi-channel sensor or the encoder number.",
      "next": "Channels start at 0. For the second ADC input enter 1."
    },
    "ru": {
      "title": "Канал или энкодер",
      "meaning": "Выбирает вход многоканального датчика или номер энкодера.",
      "next": "Каналы нумеруются с нуля. Для второго входа АЦП укажите 1."
    }
  },
  "Address": {
    "diagram": null,
    "en": {
      "title": "I²C address",
      "meaning": "Selects an AS5600 or an ADS1115 on the shared bus.",
      "next": "For ADS1115 match ADDR to the suffix. GND = 00, VDD = 01, SDA = 10, SCL = 11."
    },
    "ru": {
      "title": "Адрес I²C",
      "meaning": "Выбирает AS5600 или ADS1115 на общей шине.",
      "next": "Для ADS1115 выберите суффикс по подключению ADDR. GND = 00, VDD = 01, SDA = 10, SCL = 11."
    }
  },
  "Filter": {
    "diagram": "Filter",
    "en": {
      "title": "Smoothing",
      "meaning": "Higher levels suppress sensor noise but add lag.",
      "next": "Start low and check fast movements. Use the lowest level that removes jitter."
    },
    "ru": {
      "title": "Сглаживание",
      "meaning": "Высокий уровень лучше подавляет шум датчика, но увеличивает задержку.",
      "next": "Начните с малого и проверьте быстрые движения. Оставьте минимальный уровень, который убирает дрожание."
    }
  },
  "Dead": {
    "diagram": "Dead",
    "en": {
      "title": "Deadband",
      "meaning": "Ignores small changes around neutral. Dynamic mode moves this zone with the axis.",
      "next": "Increase just enough to keep the resting output steady."
    },
    "ru": {
      "title": "Мёртвая зона",
      "meaning": "Игнорирует малые отклонения около центра. В динамическом режиме зона перемещается вместе с осью.",
      "next": "Увеличивайте, пока выход в покое не перестанет дрожать."
    }
  },
  "Dynamic": {
    "diagram": "Filter",
    "en": {
      "title": "Dynamic deadband",
      "meaning": "Suppresses jitter even when the lever stops away from centre.",
      "next": "Try this on a throttle. Adjust the deadband while watching Out."
    },
    "ru": {
      "title": "Динамическая мёртвая зона",
      "meaning": "Подавляет дрожание и при остановке рычага вдали от центра.",
      "next": "Попробуйте на рычаге газа. Подберите размер зоны по выходной шкале."
    }
  },
  "Resolution": {
    "diagram": "Steps",
    "en": {
      "title": "Resolution",
      "meaning": "The number of bits determines how many distinct positions are available.",
      "next": "12 bits give 4096 levels. Extra bits cannot recover detail the sensor never measured."
    },
    "ru": {
      "title": "Разрешение",
      "meaning": "Количество бит определяет число различимых положений оси.",
      "next": "12 бит дают 4096 уровней. Увеличение разрядности не добавит точности самому датчику."
    }
  },
  "Offset": {
    "diagram": "Offset",
    "en": {
      "title": "Angle offset",
      "meaning": "Moves the wrap point of a rotary sensor out of the working range.",
      "next": "If Raw jumps from maximum to minimum, try 180°, write and retest before calibration."
    },
    "ru": {
      "title": "Угловое смещение",
      "meaning": "Позволяет убрать переход через ноль углового датчика из рабочего диапазона.",
      "next": "Если сигнал скачет с максимума на минимум, попробуйте 180°, запишите и проверьте до калибровки."
    }
  },
  "Scale": {
    "diagram": "Scale",
    "en": {
      "title": "Axis scale",
      "meaning": "Changes the output travel. 100% preserves the original scale.",
      "next": "Try 50% for finer control. A larger value can reach the limit early."
    },
    "ru": {
      "title": "Масштаб оси",
      "meaning": "Меняет размах выходного сигнала. 100% сохраняет исходный масштаб.",
      "next": "Попробуйте 50% для точного управления. При большом значении ось раньше достигнет границы."
    }
  },
  "Mix": {
    "diagram": "Mix",
    "en": {
      "title": "Combine axes",
      "meaning": "A function combines this input with a second logical axis. None keeps it independent.",
      "next": "Choose the operation, then select a different axis as the second source."
    },
    "ru": {
      "title": "Объединение осей",
      "meaning": "Функция объединяет этот вход с другой логической осью. Без функции ось работает отдельно.",
      "next": "Выберите операцию, затем укажите другую ось как второй источник."
    }
  },
  "Plus": {
    "diagram": "Plus",
    "en": {
      "title": "Add",
      "meaning": "Both sources contribute in the same direction.",
      "next": "Move the inputs together and check for early saturation at the end of travel."
    },
    "ru": {
      "title": "Сложение",
      "meaning": "Оба источника изменяют результат в одном направлении.",
      "next": "Переместите оба входа вместе и проверьте, не достигается ли предел слишком рано."
    }
  },
  "Minus": {
    "diagram": "Minus",
    "en": {
      "title": "Subtract",
      "meaning": "The two inputs act in opposite directions.",
      "next": "Enable centring to combine two pedals. Equal inputs then give neutral."
    },
    "ru": {
      "title": "Вычитание",
      "meaning": "Два входа действуют в противоположных направлениях.",
      "next": "Для объединения двух педалей включите центр. Тогда при равных значениях получится нейтраль."
    }
  },
  "Equal": {
    "diagram": "Equal",
    "en": {
      "title": "Copy axis",
      "meaning": "The result follows the second logical axis.",
      "next": "Select the axis to copy in the function axis field."
    },
    "ru": {
      "title": "Копирование оси",
      "meaning": "Результат повторяет вторую логическую ось.",
      "next": "В поле оси функции выберите ось, значение которой нужно повторить."
    }
  },
  "Aux": {
    "diagram": null,
    "en": {
      "title": "Axis control button",
      "meaning": "Assigns a logical button to a control such as trim or centring.",
      "next": "Enter the logical number and select its action. Zero leaves the slot unused."
    },
    "ru": {
      "title": "Кнопка управления осью",
      "meaning": "Назначает логическую кнопку для триммирования, центрирования и других действий.",
      "next": "Введите логический номер и выберите действие. Ноль оставляет позицию свободной."
    }
  },
  "EnableMix": {
    "diagram": "Mix",
    "en": {
      "title": "Enable mixing",
      "meaning": "Applies the selected axis function while this logical button is active.",
      "next": "Set the function and second axis first."
    },
    "ru": {
      "title": "Включение функции",
      "meaning": "Применяет выбранную операцию с осями, пока активна логическая кнопка.",
      "next": "Сначала выберите функцию и вторую ось."
    }
  },
  "EnableScale": {
    "diagram": "Scale",
    "en": {
      "title": "Enable scaling",
      "meaning": "Applies the configured scale while the assigned button is active.",
      "next": "Set the scale below 100% for a precision mode."
    },
    "ru": {
      "title": "Включение масштаба",
      "meaning": "Применяет заданный масштаб, пока назначенная кнопка активна.",
      "next": "Для режима точного управления задайте масштаб меньше 100%."
    }
  },
  "Recenter": {
    "diagram": "Range",
    "en": {
      "title": "Re-centre with a button",
      "meaning": "Takes the current position as the new centre during use.",
      "next": "Move to the desired neutral position and press the assigned button."
    },
    "ru": {
      "title": "Центрирование кнопкой",
      "meaning": "Принимает текущее положение за новый центр во время работы.",
      "next": "Переместите ручку в желаемую нейтраль и нажмите назначенную кнопку."
    }
  },
  "TrimReset": {
    "diagram": null,
    "en": {
      "title": "Reset trim",
      "meaning": "Clears the correction applied with the Up and Down buttons.",
      "next": "Use the middle button slot for a quick return to the original setting."
    },
    "ru": {
      "title": "Сброс триммера",
      "meaning": "Снимает поправку, введённую кнопками увеличения и уменьшения.",
      "next": "Для быстрого возврата к исходному значению используйте среднюю из трёх кнопок."
    }
  },
  "Trim": {
    "diagram": "Steps",
    "en": {
      "title": "Trim step",
      "meaning": "Up increases the axis value and Down decreases it. The divider sets the step size.",
      "next": "Use slots 1 and 3 for the pair. Increase the divider for smaller steps."
    },
    "ru": {
      "title": "Шаг триммера",
      "meaning": "Up увеличивает значение оси, Down уменьшает. Делитель задаёт величину шага.",
      "next": "Назначьте пару на кнопки 1 и 3. Для более мелких шагов увеличьте делитель."
    }
  },
  "Curve": {
    "diagram": "Curve",
    "en": {
      "title": "Response curve",
      "meaning": "Horizontal position is input travel. Height is the output sent at that position.",
      "next": "Drag a point or use the arrow keys to adjust it by 1. Hold Shift to step by 10."
    },
    "ru": {
      "title": "Кривая отклика",
      "meaning": "По горизонтали отложен ход оси, по вертикали — выход при этом положении.",
      "next": "Перетаскивайте точку или меняйте значение стрелками с шагом 1. С удержанием Shift шаг увеличивается до 10."
    }
  },
  "SelectAxis": {
    "diagram": "Curve",
    "en": {
      "title": "Select an axis",
      "meaning": "The large graph shows the selected axis.",
      "next": "Click a thumbnail to edit its curve."
    },
    "ru": {
      "title": "Выбор оси",
      "meaning": "На большом графике показана кривая выбранной оси.",
      "next": "Нажмите на миниатюру оси, чтобы изменить её кривую."
    }
  },
  "Preset": {
    "diagram": "Curve",
    "en": {
      "title": "Apply a profile",
      "meaning": "Click a profile to replace the curve of the selected axis.",
      "next": "S-Curve 1 reduces sensitivity near the center. S-Curve 2 increases it."
    },
    "ru": {
      "title": "Применить профиль",
      "meaning": "Нажмите на профиль, чтобы заменить кривую выбранной оси.",
      "next": "S-кривая 1 снижает чувствительность около центра, а S-кривая 2 повышает её."
    }
  },
  "StoreCurve": {
    "diagram": null,
    "en": {
      "title": "Copy curve",
      "meaning": "Copy the current curve to another axis without changing its other settings.",
      "next": "Select the destination axis and click Copy."
    },
    "ru": {
      "title": "Копирование кривой",
      "meaning": "Кривая заменит текущую кривую другой оси. Остальные настройки этой оси сохранятся.",
      "next": "Выберите нужную ось в списке и нажмите «Копировать»."
    }
  },
  "ResetCurve": {
    "diagram": null,
    "en": {
      "title": "Restore profile",
      "meaning": "Restores the factory shape of this slot and discards its saved curve.",
      "next": "Click the restored preview to apply it to the selected axes."
    },
    "ru": {
      "title": "Восстановить профиль",
      "meaning": "Возвращает исходную форму этой ячейки. Сохранённая в ней кривая будет заменена.",
      "next": "Щёлкните по восстановленной миниатюре, чтобы применить её к выбранным осям."
    }
  },
  "Registers": {
    "diagram": "Chain",
    "en": {
      "title": "Shift register chain",
      "meaning": "Each chip adds eight inputs. This row becomes available when LATCH, CLK and DATA are assigned.",
      "next": "Set the number of buttons. For 12 inputs the controller needs two registers."
    },
    "ru": {
      "title": "Цепочка регистров",
      "meaning": "Каждая микросхема даёт восемь входов. Строка доступна после назначения LATCH, CLK и DATA.",
      "next": "Задайте число кнопок. Для 12 входов понадобятся два регистра."
    }
  },
  "Latch": {
    "diagram": "Chain",
    "en": {
      "title": "LATCH",
      "meaning": "Captures the state of all parallel inputs at once.",
      "next": "Assign the latch pin in Pin Config. Look for SH/LD on 74HC165 or PAR/SER on CD4021."
    },
    "ru": {
      "title": "Защёлка LATCH",
      "meaning": "Одновременно запоминает состояния всех параллельных входов.",
      "next": "Назначьте пин LATCH. На 74HC165 ищите SH/LD, на CD4021 — PAR/SER."
    }
  },
  "Clock": {
    "diagram": "Chain",
    "en": {
      "title": "CLK",
      "meaning": "Clock pulses shift the captured bits towards DATA.",
      "next": "Assign CLK in Pin Config. Several chains can share a clock."
    },
    "ru": {
      "title": "Тактовый сигнал CLK",
      "meaning": "Импульсы сдвигают сохранённые биты к выходу DATA.",
      "next": "Назначьте CLK в настройках пинов. Несколько цепочек могут использовать общий тактовый сигнал."
    }
  },
  "Data": {
    "diagram": "Chain",
    "en": {
      "title": "DATA",
      "meaning": "Reads one chain of register inputs in sequence.",
      "next": "Assign a separate data pin for each chain. Use QH on 74HC165 or Q8 on CD4021."
    },
    "ru": {
      "title": "Линия данных DATA",
      "meaning": "Последовательно считывает входы одной цепочки регистров.",
      "next": "Назначьте отдельный вход данных каждой цепочке. Используйте QH на 74HC165 или Q8 на CD4021."
    }
  },
  "PullDown": {
    "diagram": "Down",
    "en": {
      "title": "Pull Down",
      "meaning": "A resistor holds the idle input low. Pressing the button drives it high.",
      "next": "Match the chip marking. If all idle buttons appear pressed, check the pull direction."
    },
    "ru": {
      "title": "Подтяжка к земле",
      "meaning": "Резистор удерживает вход на низком уровне. При нажатии уровень становится высоким.",
      "next": "Сверьте маркировку микросхемы. Если в покое все кнопки нажаты, проверьте тип подтяжки."
    }
  },
  "PullUp": {
    "diagram": "Up",
    "en": {
      "title": "Pull Up",
      "meaning": "A resistor holds the idle input high. Pressing the button connects it to ground.",
      "next": "Match the chip marking. If all idle buttons appear pressed, check the pull direction."
    },
    "ru": {
      "title": "Подтяжка к питанию",
      "meaning": "Резистор удерживает вход на высоком уровне. Кнопка замыкает вход на землю.",
      "next": "Сверьте маркировку микросхемы. Если в покое все кнопки нажаты, проверьте тип подтяжки."
    }
  },
  "Fast": {
    "diagram": "Encoder",
    "en": {
      "title": "Fast encoder",
      "meaning": "Encoder 0 uses A8 and A9 and supplies an axis only.",
      "next": "Assign both pins to Fast Encoder. Choose Encoder as the axis source and channel 0."
    },
    "ru": {
      "title": "Быстрый энкодер",
      "meaning": "Энкодер 0 использует A8 и A9 и работает только как ось.",
      "next": "Назначьте обоим пинам быстрый энкодер. В источнике оси выберите энкодер и укажите канал 0."
    }
  },
  "Slow": {
    "diagram": "Encoder",
    "en": {
      "title": "Slow encoders",
      "meaning": "Encoders 1–15 can trigger a button per direction or drive an axis.",
      "next": "Assign Encoder A and B in Button Config. Check the two logical numbers shown here."
    },
    "ru": {
      "title": "Медленные энкодеры",
      "meaning": "Энкодеры 1–15 могут нажимать отдельную кнопку для каждого направления или управлять осью.",
      "next": "Назначьте Encoder A и B в настройках кнопок. Здесь проверьте пару логических номеров."
    }
  },
  "Rate": {
    "diagram": "Encoder",
    "en": {
      "title": "Encoder resolution",
      "meaning": "1×, 2× and 4× count one, two or four transitions per signal cycle.",
      "next": "Turn one detent at a time. Reduce the multiplier for extra steps, increase it for missed steps."
    },
    "ru": {
      "title": "Разрешение энкодера",
      "meaning": "Режимы 1×, 2× и 4× учитывают один, два или четыре перехода за период сигнала.",
      "next": "Поверните на один щелчок. При лишних шагах уменьшите множитель, при пропусках увеличьте."
    }
  },
  "Pwm": {
    "diagram": "Pwm",
    "en": {
      "title": "PWM brightness",
      "meaning": "The longer the pulse, the brighter the LED.",
      "next": "Assign a PWM pin first. With axis control off, set a fixed duty cycle."
    },
    "ru": {
      "title": "Яркость ШИМ",
      "meaning": "Чем длиннее импульс, тем ярче светодиод.",
      "next": "Сначала назначьте пин ШИМ. Для постоянной яркости отключите привязку к оси и задайте заполнение."
    }
  },
  "PwmAxis": {
    "diagram": "Scale",
    "en": {
      "title": "Brightness from an axis",
      "meaning": "The selected axis controls the PWM output.",
      "next": "Enable the link and choose an axis, for example a panel dimmer."
    },
    "ru": {
      "title": "Яркость от оси",
      "meaning": "Выбранная ось управляет выходом ШИМ.",
      "next": "Включите привязку и выберите ось, например регулятор подсветки панели."
    }
  },
  "Mono": {
    "diagram": "Indicator",
    "en": {
      "title": "Single-colour LEDs",
      "meaning": "Each row links an indicator to a logical button.",
      "next": "Assign LED pins, then enter the logical number that should light the indicator."
    },
    "ru": {
      "title": "Одноцветные светодиоды",
      "meaning": "Каждая строка связывает индикатор с логической кнопкой.",
      "next": "Назначьте пины светодиодов, затем введите номер логической кнопки, которая должна включать индикатор."
    }
  },
  "Host": {
    "diagram": null,
    "en": {
      "title": "External control",
      "meaning": "Hands this LED over to software sending USB HID reports.",
      "next": "Enable External and write the settings. Click the LED number to test it."
    },
    "ru": {
      "title": "Внешнее управление",
      "meaning": "Передаёт управление светодиодом программе, которая отправляет отчёты USB HID.",
      "next": "Включите внешнее управление и запишите настройки. Для проверки щёлкните номер светодиода."
    }
  },
  "LedNormal": {
    "diagram": "Normal",
    "en": {
      "title": "Normal light",
      "meaning": "The LED lights when the input is active.",
      "next": "Choose a timer to make it blink while active."
    },
    "ru": {
      "title": "Прямая индикация",
      "meaning": "Светодиод горит при активном входе.",
      "next": "Выберите таймер, чтобы в этом состоянии индикатор мигал."
    }
  },
  "LedInverse": {
    "diagram": "Inverse",
    "en": {
      "title": "Inverted light",
      "meaning": "The LED lights when the input is inactive.",
      "next": "Use as an indicator that goes out when the button is pressed."
    },
    "ru": {
      "title": "Обратная индикация",
      "meaning": "Светодиод горит при неактивном входе.",
      "next": "Подходит для индикатора, который должен гаснуть при нажатии."
    }
  },
  "Blink": {
    "diagram": "Blink",
    "en": {
      "title": "Blink timer",
      "meaning": "Makes an active LED blink. A dash gives steady light.",
      "next": "Choose one of four timers. All indicators using that timer share its interval."
    },
    "ru": {
      "title": "Таймер мигания",
      "meaning": "Заставляет активный светодиод мигать. Прочерк задаёт постоянное свечение.",
      "next": "Выберите один из четырёх таймеров. Его интервал общий для всех назначенных индикаторов."
    }
  },
  "Strip": {
    "diagram": "Strip",
    "en": {
      "title": "Addressable LEDs",
      "meaning": "The count is the number of LEDs in the chain on A10.",
      "next": "Choose WS2812B or PL9823 in Pin Config, enter the count and choose an effect."
    },
    "ru": {
      "title": "Адресные светодиоды",
      "meaning": "Количество указывает длину цепочки светодиодов на A10.",
      "next": "Выберите WS2812B или PL9823 в настройках пинов, укажите количество и эффект."
    }
  },
  "Static": {
    "diagram": "Strip",
    "en": {
      "title": "Static colours",
      "meaning": "Each selected LED keeps the assigned colour.",
      "next": "Select one or more LEDs, then choose a colour. Right-click an LED to link a logical button."
    },
    "ru": {
      "title": "Статические цвета",
      "meaning": "Каждый выбранный светодиод сохраняет заданный цвет.",
      "next": "Выделите один или несколько светодиодов и задайте цвет. Правой кнопкой мыши можно привязать логическую кнопку."
    }
  },
  "Rainbow": {
    "diagram": "Rainbow",
    "en": {
      "title": "Rainbow",
      "meaning": "Cycles through the spectrum automatically.",
      "next": "Adjust rainbow brightness and the interval between colour changes."
    },
    "ru": {
      "title": "Радуга",
      "meaning": "Автоматически перебирает цвета спектра.",
      "next": "Задайте яркость радуги и интервал между сменами цвета."
    }
  },
  "Flow": {
    "diagram": "Flow",
    "en": {
      "title": "Colour flow",
      "meaning": "At each step every LED passes its colour to the next.",
      "next": "Set the starting colours and reduce the interval for faster movement."
    },
    "ru": {
      "title": "Бегущие цвета",
      "meaning": "На каждом шаге светодиод передаёт свой цвет следующему.",
      "next": "Задайте начальные цвета. Чтобы ускорить движение, уменьшите интервал."
    }
  },
  "Interval": {
    "diagram": "Flow",
    "en": {
      "title": "Effect interval",
      "meaning": "Time between successive steps of Rainbow or Flow.",
      "next": "Increase for a slower effect. Static colour has no interval."
    },
    "ru": {
      "title": "Интервал эффекта",
      "meaning": "Время между шагами радуги или потока.",
      "next": "Для медленного перехода увеличьте интервал. Статическому цвету интервал не нужен."
    }
  },
  "SimHub": {
    "diagram": null,
    "en": {
      "title": "SimHub",
      "meaning": "Lets SimHub control addressable LEDs using game telemetry.",
      "next": "Set the same count in FreeJoy and SimHub. Use up to 50 LEDs with firmware 1.8.0 or later, or 20 with 1.7.3."
    },
    "ru": {
      "title": "SimHub",
      "meaning": "Передаёт управление адресными светодиодами программе SimHub по телеметрии игры.",
      "next": "Укажите одинаковое количество светодиодов в FreeJoy и SimHub. Прошивка 1.8.0 и новее поддерживает до 50 светодиодов, а 1.7.3 — до 20."
    }
  },
  "Color": {
    "diagram": "Strip",
    "en": {
      "title": "LED colour",
      "meaning": "The wheel sets hue and saturation. Value adjusts brightness.",
      "next": "Select one or more LEDs, then pick a colour or enter red, green and blue values from 0 to 255."
    },
    "ru": {
      "title": "Цвет светодиода",
      "meaning": "Круг задаёт оттенок и насыщенность. Отдельная шкала регулирует яркость.",
      "next": "Выделите один или несколько светодиодов. Выберите цвет или введите значения RGB от 0 до 255."
    }
  },
  "LedButton": {
    "diagram": "Normal",
    "en": {
      "title": "Button-controlled colour",
      "meaning": "Links the selected addressable LED to a logical button.",
      "next": "Enter the logical number. Invert the state to light the LED when the button is released."
    },
    "ru": {
      "title": "Цвет по кнопке",
      "meaning": "Связывает выбранный адресный светодиод с логической кнопкой.",
      "next": "Задайте логический номер. Включите инверсию, чтобы светодиод горел при отпущенной кнопке."
    }
  },
  "Board": {
    "diagram": null,
    "en": {
      "title": "Board layout",
      "meaning": "Shows the pin positions for the selected board.",
      "next": "Match the drawing to your board. Hover over Pin Info entries to locate compatible pins."
    },
    "ru": {
      "title": "Расположение пинов",
      "meaning": "Показывает расположение выводов выбранной платы.",
      "next": "Выберите свою плату. Наведите курсор на строку в разделе информации о пинах, чтобы подсветить подходящие выводы."
    }
  },
  "Matrix": {
    "diagram": "Matrix",
    "en": {
      "title": "Button matrix",
      "meaning": "The number of intersections equals rows multiplied by columns.",
      "next": "Two rows and three columns give six inputs using five pins."
    },
    "ru": {
      "title": "Матрица кнопок",
      "meaning": "Число пересечений равно произведению количества строк и столбцов.",
      "next": "Две строки и три столбца дают шесть входов на пяти пинах."
    }
  },
  "Total": {
    "diagram": null,
    "en": {
      "title": "Physical input count",
      "meaning": "Includes individual buttons, matrix positions, register inputs and axis zones.",
      "next": "Check this total in Button Config before assigning logical actions."
    },
    "ru": {
      "title": "Количество входов",
      "meaning": "Учитывает одиночные кнопки, пересечения матрицы, входы регистров и зоны осей.",
      "next": "Сверьте итог с физическими кнопками перед назначением логических действий."
    }
  },
  "LedTotal": {
    "diagram": null,
    "en": {
      "title": "Indicator count",
      "meaning": "Counts individual and matrix LEDs.",
      "next": "Set the addressable strip length separately in LED/PWM."
    },
    "ru": {
      "title": "Количество индикаторов",
      "meaning": "Считает одиночные и матричные светодиоды.",
      "next": "Длина адресной ленты задаётся отдельно на вкладке LED/PWM."
    }
  },
  "Device": {
    "diagram": null,
    "en": {
      "title": "Active device",
      "meaning": "Selects the controller that will receive read and write commands.",
      "next": "After switching devices, read its configuration before editing."
    },
    "ru": {
      "title": "Активное устройство",
      "meaning": "Определяет, с каким контроллером работают кнопки чтения и записи.",
      "next": "При смене устройства сначала считайте его настройки."
    }
  },
  "Read": {
    "diagram": "Read",
    "en": {
      "title": "Read from device",
      "meaning": "Replaces the settings in the editor with those on the selected controller.",
      "next": "Save any edits to a file first. Reading also enables change tracking."
    },
    "ru": {
      "title": "Считать с устройства",
      "meaning": "Заменяет настройки в редакторе конфигурацией выбранного контроллера.",
      "next": "Сначала сохраните нужные правки в файл. После чтения программа сможет отслеживать различия."
    }
  },
  "Write": {
    "diagram": "Write",
    "en": {
      "title": "Write to device",
      "meaning": "Sends the entire configuration in the editor to the selected controller.",
      "next": "Check the device name. After a read, turquoise indicates changes waiting to be written."
    },
    "ru": {
      "title": "Записать на устройство",
      "meaning": "Отправляет всю конфигурацию из редактора на выбранный контроллер.",
      "next": "Проверьте имя устройства. После чтения бирюзовый цвет указывает на незаписанные изменения."
    }
  },
  "Profile": {
    "diagram": "Open",
    "en": {
      "title": "Configuration profiles",
      "meaning": "Selecting a profile loads its settings into the editor immediately.",
      "next": "Save your changes before switching. Use Write to apply the profile to the controller."
    },
    "ru": {
      "title": "Файлы конфигурации",
      "meaning": "При выборе профиля его настройки сразу загружаются в редактор.",
      "next": "Сохраните правки до переключения. Для применения профиля запишите его на устройство."
    }
  },
  "Folder": {
    "diagram": null,
    "en": {
      "title": "Profile folder",
      "meaning": "The sidebar lists .cfg files from this folder.",
      "next": "Choose the folder containing your saved game profiles."
    },
    "ru": {
      "title": "Папка профилей",
      "meaning": "В боковом списке отображаются файлы .cfg из этой папки.",
      "next": "Выберите каталог с сохранёнными профилями для игр."
    }
  },
  "Open": {
    "diagram": "Open",
    "en": {
      "title": "Open a configuration",
      "meaning": "Loads a .cfg file into the editor. The controller keeps its current settings.",
      "next": "Check the loaded profile before writing it to the device."
    },
    "ru": {
      "title": "Открыть конфигурацию",
      "meaning": "Загружает файл .cfg в редактор. Настройки на контроллере сохраняются.",
      "next": "Проверьте загруженный профиль перед записью на устройство."
    }
  },
  "Save": {
    "diagram": "Save",
    "en": {
      "title": "Save to file",
      "meaning": "Stores the current editor settings in a .cfg file.",
      "next": "Use a separate name for each game. To back up the device, read it first."
    },
    "ru": {
      "title": "Сохранить в файл",
      "meaning": "Сохраняет текущие настройки редактора в файл .cfg.",
      "next": "Используйте разные имена для игр. Для резервной копии контроллера сначала считайте его настройки."
    }
  },
  "Clear": {
    "diagram": null,
    "en": {
      "title": "Reset configuration",
      "meaning": "Restores defaults in the editor after confirmation. Unsaved edits are lost.",
      "next": "Save a copy first. The controller only changes when you write to it."
    },
    "ru": {
      "title": "Сброс конфигурации",
      "meaning": "После подтверждения вернёт исходные значения в редакторе. Несохранённые правки пропадут.",
      "next": "Сначала сохраните копию. На контроллере настройки изменятся только после записи."
    }
  },
  "Debug": {
    "diagram": null,
    "en": {
      "title": "Diagnostics",
      "meaning": "Shows application messages, button events and packet statistics.",
      "next": "Drag the divider to adjust the panel height. The app remembers it."
    },
    "ru": {
      "title": "Диагностика",
      "meaning": "Показывает сообщения программы, события кнопок и статистику пакетов.",
      "next": "Перетащите разделитель, чтобы изменить высоту панели. Программа запомнит её."
    }
  },
  "Wiki": {
    "diagram": null,
    "en": {
      "title": "FreeJoy Wiki",
      "meaning": "Opens the project documentation in your browser.",
      "next": "Use the wiring examples and setup guides for your hardware."
    },
    "ru": {
      "title": "Вики FreeJoy",
      "meaning": "Открывает документацию проекта в браузере.",
      "next": "В ней есть примеры подключения и инструкции по настройке оборудования."
    }
  },
  "Log": {
    "diagram": null,
    "en": {
      "title": "Application log",
      "meaning": "Shows time-stamped messages from the configurator.",
      "next": "Check the latest entries after a read or write error."
    },
    "ru": {
      "title": "Журнал приложения",
      "meaning": "Показывает сообщения конфигуратора со временем события.",
      "next": "При ошибке чтения или записи проверьте последние строки."
    }
  },
  "ButtonLog": {
    "diagram": "Pulse",
    "en": {
      "title": "Button events",
      "meaning": "The two logs show logical presses and releases with timestamps.",
      "next": "Compare the times for one number to check the duration of a press."
    },
    "ru": {
      "title": "События кнопок",
      "meaning": "Два журнала показывают время нажатий и отпусканий логических кнопок.",
      "next": "Сравните время событий одного номера, чтобы проверить длительность нажатия."
    }
  },
  "Packets": {
    "diagram": null,
    "en": {
      "title": "USB packets",
      "meaning": "Shows the number of packets received and the average time between them in milliseconds.",
      "next": "If the count stops increasing, check the connection and selected device."
    },
    "ru": {
      "title": "Пакеты USB",
      "meaning": "Показывает количество принятых пакетов и среднее время между ними в миллисекундах.",
      "next": "Если счётчик остановился, проверьте подключение и выбор устройства."
    }
  },
  "LogFile": {
    "diagram": null,
    "en": {
      "title": "Log to file",
      "meaning": "Requests a text copy of new application messages for diagnostics.",
      "next": "Enable before reproducing a problem and turn it off afterwards."
    },
    "ru": {
      "title": "Запись журнала",
      "meaning": "Включает запись новых сообщений приложения в текстовый файл для диагностики.",
      "next": "Включите перед воспроизведением ошибки и выключите после проверки."
    }
  },
  "UsbName": {
    "diagram": null,
    "en": {
      "title": "USB device name",
      "meaning": "Sets the name the controller reports over USB.",
      "next": "Choose a distinctive name. Windows may cache a previous name."
    },
    "ru": {
      "title": "Имя USB-устройства",
      "meaning": "Задаёт имя, которое контроллер сообщает по USB.",
      "next": "Дайте контроллеру узнаваемое имя. Windows может запоминать старое название."
    }
  },
  "UsbPeriod": {
    "diagram": null,
    "en": {
      "title": "USB report interval",
      "meaning": "Sets the time between joystick reports sent to the computer.",
      "next": "A shorter interval sends updates more often. Check the actual interval in diagnostics."
    },
    "ru": {
      "title": "Период обмена USB",
      "meaning": "Задаёт время между отправками отчётов джойстика на компьютер.",
      "next": "Меньший интервал даёт более частые обновления. Фактический интервал смотрите в диагностике."
    }
  },
  "UsbId": {
    "diagram": null,
    "en": {
      "title": "USB identifiers",
      "meaning": "VID identifies the vendor and PID the product. Changing either may prevent detection.",
      "next": "Keep the defaults unless necessary. Recovery may require flashing via ST-Link or UART."
    },
    "ru": {
      "title": "Идентификаторы USB",
      "meaning": "VID обозначает производителя, PID — продукт. При замене устройство может перестать определяться.",
      "next": "Без необходимости оставьте штатные значения. Для восстановления может понадобиться прошивка через ST-Link или UART."
    }
  },
  "RemoveName": {
    "diagram": null,
    "en": {
      "title": "Clear cached name",
      "meaning": "Removes the cached joystick name for this VID/PID from the Windows registry.",
      "next": "Check both IDs first. Other devices with the same pair may be affected."
    },
    "ru": {
      "title": "Удалить сохранённое имя",
      "meaning": "Удаляет имя джойстика для этой пары VID/PID из реестра Windows.",
      "next": "Сначала сверьте оба кода. Изменение может затронуть другие устройства с той же парой."
    }
  },
  "Boot": {
    "diagram": null,
    "en": {
      "title": "Enter flasher mode",
      "meaning": "Restarts a controller running FreeJoy in its USB bootloader.",
      "next": "Back up the configuration first. Wait until FreeJoy Flasher appears before choosing firmware."
    },
    "ru": {
      "title": "Режим загрузчика",
      "meaning": "Перезапускает контроллер с FreeJoy в режиме загрузчика USB.",
      "next": "Сохраните резервную копию настроек. Перед выбором прошивки дождитесь появления FreeJoy Flasher."
    }
  },
  "Flash": {
    "diagram": null,
    "en": {
      "title": "Update firmware",
      "meaning": "Writes a firmware image to the controller in flasher mode.",
      "next": "Select the correct .bin for the board. Keep USB connected until the update finishes."
    },
    "ru": {
      "title": "Обновить прошивку",
      "meaning": "Записывает прошивку на контроллер в режиме загрузчика.",
      "next": "Выберите подходящий для платы файл .bin. Не отключайте USB до завершения обновления."
    }
  },
  "Language": {
    "diagram": null,
    "en": {
      "title": "Interface language",
      "meaning": "Changes the language of the editor and help cards.",
      "next": "If some labels still use the old language, save your work and restart the app."
    },
    "ru": {
      "title": "Язык интерфейса",
      "meaning": "Меняет язык редактора и подсказок.",
      "next": "Если часть подписей осталась на прежнем языке, сохраните работу и перезапустите программу."
    }
  },
  "Restart": {
    "diagram": null,
    "en": {
      "title": "Restart application",
      "meaning": "Closes and reopens the configurator.",
      "next": "Save unfinished edits to a file before restarting."
    },
    "ru": {
      "title": "Перезапуск программы",
      "meaning": "Закрывает и заново открывает конфигуратор.",
      "next": "Сохраните незавершённые правки в файл до перезапуска."
    }
  },
  "Theme": {
    "diagram": null,
    "en": {
      "title": "Appearance",
      "meaning": "Choose Midnight for deep blue, Arctic for light surfaces or Charcoal for neutral greys.",
      "next": "Your browser remembers the theme. Use the palette icon in the sidebar to change it from any tab."
    },
    "ru": {
      "title": "Оформление",
      "meaning": "Midnight — тёмно-синяя тема, Arctic — светлая, Charcoal — графитовая.",
      "next": "Браузер запоминает выбор. Значок палитры внизу боковой панели открывает список тем на любой вкладке."
    }
  },
  "Font": {
    "diagram": null,
    "en": {
      "title": "Text size",
      "meaning": "Changes text size in the editor and help cards.",
      "next": "Enlarge the window if longer labels no longer fit."
    },
    "ru": {
      "title": "Размер шрифта",
      "meaning": "Меняет размер текста в редакторе и подсказках.",
      "next": "Если длинные подписи перестали помещаться, увеличьте окно."
    }
  },
  "About": {
    "diagram": null,
    "en": {
      "title": "About FreeJoy",
      "meaning": "Shows information about the configurator.",
      "next": "Check the version when reporting a problem."
    },
    "ru": {
      "title": "О FreeJoy",
      "meaning": "Показывает информацию о конфигураторе.",
      "next": "При сообщении о проблеме проверьте версию программы."
    }
  }
};
