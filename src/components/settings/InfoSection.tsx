import { User, Calendar, Users, Ruler, Scale, Mail, Phone, AlertCircle, Activity } from 'lucide-react'
import { useAppStore } from '../../stores/useAppStore'
import { InfoCard } from './InfoCard'

export function InfoSection() {
    const store = useAppStore()

    const basicFields = [
        { icon: User, label: "昵称", key: 'userName', value: store.userName },
        { icon: Calendar, label: "年龄", key: 'age', value: store.age, type: 'number', unit: '岁' },
        { icon: Users, label: "性别", key: 'gender', value: store.gender, type: 'select', options: ['女', '男', '其他', '保密'] },
        { icon: Mail, label: "邮箱", key: 'email', value: store.email, type: 'email' },
    ]

    const bodyFields = [
        { icon: Ruler, label: "身高", key: 'height', value: store.height, type: 'number', unit: 'cm' },
        { icon: Scale, label: "体重", key: 'weight', value: store.weight, type: 'number', unit: 'kg' },
        { icon: AlertCircle, label: "过敏源", key: 'allergies', value: store.allergies },
    ]

    return (
        <div className="space-y-6">
            {/* Basic Info Group */}
            <section>
                <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3 px-1">基础信息</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {basicFields.map((f: any) => (
                        <InfoCard
                            key={f.key}
                            {...f}
                            fieldKey={f.key}
                            editable={true}
                        />
                    ))}
                </div>
            </section>

            {/* Body Metrics Group */}
            <section>
                <div className="flex items-center gap-2 mb-3 px-1">
                    <Activity size={16} className="text-blue-500" />
                    <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider">身体数据</h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {bodyFields.map((f: any) => (
                        <InfoCard
                            key={f.key}
                            {...f}
                            fieldKey={f.key}
                            editable={true}
                        />
                    ))}
                </div>
            </section>
        </div>
    )
}

