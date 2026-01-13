// ===== 天气服务 =====
import { Geolocation } from '@capacitor/geolocation';

export interface WeatherData {
    temp: number
    feelsLike: number
    humidity: number
    desc: string
    icon: string
    tip: string
    location?: string
}

// Map wttr.in weather codes to our icons
const WEATHER_CODE_MAP: Record<string, { desc: string; icon: string }> = {
    '113': { desc: '晴', icon: 'Sun' },
    '116': { desc: '多云', icon: 'CloudSun' },
    '119': { desc: '阴', icon: 'Cloud' },
    '122': { desc: '阴', icon: 'Cloud' },
    '143': { desc: '雾', icon: 'CloudFog' },
    '176': { desc: '零星小雨', icon: 'CloudRain' },
    '200': { desc: '雷雨', icon: 'CloudLightning' },
    '227': { desc: '小雪', icon: 'Snowflake' },
    '230': { desc: '暴雪', icon: 'Snowflake' },
    '248': { desc: '浓雾', icon: 'CloudFog' },
    '266': { desc: '小雨', icon: 'CloudRain' },
    '296': { desc: '小雨', icon: 'CloudRain' },
    '302': { desc: '大雨', icon: 'CloudRainWind' },
    '308': { desc: '大雨', icon: 'CloudRainWind' },
    '353': { desc: '小雨', icon: 'CloudRain' },
    '356': { desc: '中雨', icon: 'CloudRain' },
    '359': { desc: '大雨', icon: 'CloudRainWind' },
}

function getHealthTip(temp: number, humidity: number, desc: string): string {
    // 1. Extreme Cold (Thyroid Alert)
    if (temp <= 5) return '寒冷预警：甲减患者体温调节偏弱，请务必「多穿一件」，护好颈部。';
    if (temp <= 12) return '气温较低，代谢减慢，建议补充温热食物，注意保暖。';

    // 2. Extreme Heat
    if (temp >= 35) return '高温酷暑：请避免户外活动，心慌手抖请及时监测心率。';
    if (temp >= 30) return '天气炎热，请多饮水，出汗多时注意补充电解质。';

    // 3. Humidity alerts
    if (humidity > 85) return '空气潮湿，体感黏腻，注意祛湿，避免久坐空调出风口。';
    if (humidity < 20) return '空气极度干燥，请多喝水，必要时使用加湿器滋润呼吸道。';

    // 4. Weather Type alerts
    if (desc.includes('雨')) return '阴雨天气可能影响情绪，试着做些室内拉伸运动吧。';
    if (desc.includes('雪')) return '雪天路滑，出行注意安全，回家记得泡脚驱寒。';
    if (desc.includes('雾') || desc.includes('霾')) return '空气质量欠佳，易敏感人群建议佩戴口罩，减少户外逗留。';

    // 5. Default Good Weather
    return '今日天气适宜，出门晒晒太阳，促进钙吸收和心情愉悦。';
}

export async function fetchWeather(): Promise<WeatherData> {
    try {
        let url = 'https://wttr.in/?format=j1';

        // Try getting location using Capacitor Geolocation
        try {
            // 1. 检查权限状态
            const permissions = await Geolocation.checkPermissions();

            if (permissions.location !== 'granted') {
                // 2. 请求权限
                const requestResult = await Geolocation.requestPermissions();
                if (requestResult.location !== 'granted') {
                    throw new Error('Location permission denied');
                }
            }

            // 3. 获取坐标
            const position = await Geolocation.getCurrentPosition({ timeout: 5000 });
            const { latitude, longitude } = position.coords;

            // 4. 将坐标传给天气 API
            url = `https://wttr.in/${latitude},${longitude}?format=j1`;
            console.log('Current position:', position.coords);
        } catch (e) {
            console.log('Location access denied or timeout, using IP fallback', e);
        }

        const response = await fetch(url, {
            headers: { 'Accept': 'application/json' },
            mode: 'cors'
        })

        if (!response.ok) {
            throw new Error('Weather API failed')
        }

        const data = await response.json()
        const current = data.current_condition[0]
        const area = data.nearest_area[0]

        const code = current.weatherCode
        const temp = parseInt(current.temp_C)
        const humidity = parseInt(current.humidity)

        // Map description
        const weatherInfo = WEATHER_CODE_MAP[code] || { desc: current.weatherDesc[0].value, icon: 'CloudSun' }

        // Construct cleaner location name
        const city = area.areaName[0].value
        // const region = area.region[0].value 

        return {
            temp,
            feelsLike: parseInt(current.FeelsLikeC),
            humidity,
            desc: weatherInfo.desc,
            icon: weatherInfo.icon,
            tip: getHealthTip(temp, humidity, weatherInfo.desc),
            location: city
        }
    } catch (error) {
        console.warn('获取天气失败，使用默认数据:', error)
        // Default Fallback
        return {
            temp: 22,
            feelsLike: 22,
            humidity: 50,
            desc: '晴',
            icon: 'Sun',
            tip: '无法获取实时天气，但无论阴晴，都要照顾好自己。',
            location: '无法定位'
        }
    }
}
