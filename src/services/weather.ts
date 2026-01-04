// ===== 天气服务 =====

export interface WeatherData {
    temp: number
    feelsLike: number
    humidity: number
    desc: string
    icon: string
    tip: string
}

const WEATHER_CODE_MAP: Record<string, { desc: string; icon: string }> = {
    '113': { desc: '晴天', icon: 'Sun' },
    '116': { desc: '多云', icon: 'CloudSun' },
    '119': { desc: '阴天', icon: 'Cloud' },
    '122': { desc: '阴', icon: 'Cloud' },
    '143': { desc: '薄雾', icon: 'CloudFog' },
    '176': { desc: '小雨', icon: 'CloudRain' },
    '200': { desc: '雷阵雨', icon: 'CloudLightning' },
    '227': { desc: '小雪', icon: 'Snowflake' },
    '230': { desc: '暴风雪', icon: 'Snowflake' },
    '248': { desc: '雾', icon: 'CloudFog' },
    '266': { desc: '小雨', icon: 'CloudRain' },
    '296': { desc: '小雨', icon: 'CloudRain' },
    '302': { desc: '大雨', icon: 'CloudRainWind' },
}

function getHealthTip(temp: number, humidity: number): string {
    if (temp < 5) return '严寒天气，甲减患者更怕冷，请做好保暖'
    if (temp < 10) return '天冷注意保暖，甲减患者体温调节较弱'
    if (temp > 35) return '高温预警，多补水，避免户外活动'
    if (temp > 30) return '高温天气多补水，注意防暑降温'
    if (humidity > 85) return '空气潮湿，注意祛湿养生'
    if (humidity < 30) return '空气干燥，多喝温水'
    return '天气舒适，适合户外活动'
}

export async function fetchWeather(): Promise<WeatherData> {
    try {
        const response = await fetch('https://wttr.in/?format=j1', {
            headers: { 'Accept': 'application/json' }
        })

        if (!response.ok) {
            throw new Error('Weather API failed')
        }

        const data = await response.json()
        const current = data.current_condition[0]
        const code = current.weatherCode

        const temp = parseInt(current.temp_C)
        const humidity = parseInt(current.humidity)

        const weather = WEATHER_CODE_MAP[code] || { desc: '天气', icon: 'CloudSun' }

        return {
            temp,
            feelsLike: parseInt(current.FeelsLikeC),
            humidity,
            desc: weather.desc,
            icon: weather.icon,
            tip: getHealthTip(temp, humidity)
        }
    } catch (error) {
        console.error('获取天气失败:', error)
        // 返回默认数据
        return {
            temp: 20,
            feelsLike: 18,
            humidity: 60,
            desc: '天气',
            icon: 'Sun',
            tip: '保持温暖，照顾好自己'
        }
    }
}
