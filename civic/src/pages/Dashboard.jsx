import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { AlertTriangle, Clock, CheckCircle, Users, Plus, FileText, BarChart3, ArrowUp, ArrowDown, Bot } from 'lucide-react'

const mockReports = [
	{ id: 1, category: 'Pothole', status: 'Open' },
	{ id: 2, category: 'Streetlight', status: 'Resolved' },
	{ id: 3, category: 'Trash', status: 'In Progress' },
	{ id: 4, category: 'Pothole', status: 'Open' },
]

const mockIssues = [
	{ 
		id: 1234, 
		title: 'Streetlight not working on MG Road', 
		priority: 'High', 
		time: '2 hours ago',
		status: 'Ongoing',
		eta: '6 hours',
		assignedDepartment: 'Public Works',
		aiPredictedDepartment: 'Public Works',
		aiUrgency: 'High',
		aiConfidence: 92
	},
	{ 
		id: 1233, 
		title: 'Garbage collection missed in Sector 15', 
		priority: 'Medium', 
		time: '4 hours ago',
		status: 'Pending',
		assignedDepartment: 'Sanitation',
		aiPredictedDepartment: 'Sanitation',
		aiUrgency: 'Medium',
		aiConfidence: 88
	},
	{ 
		id: 1232, 
		title: 'Water leakage reported near City Mall', 
		priority: 'High', 
		time: '6 hours ago',
		status: 'Ongoing',
		eta: '4 hours',
		assignedDepartment: 'Water Supply',
		aiPredictedDepartment: 'Water Supply',
		aiUrgency: 'High',
		aiConfidence: 95
	},
	{ 
		id: 1231, 
		title: 'Pothole on Highway 45', 
		priority: 'Medium', 
		time: '8 hours ago',
		status: 'Resolved',
		assignedDepartment: 'Public Works',
		aiPredictedDepartment: 'Public Works',
		aiUrgency: 'Medium',
		aiConfidence: 85
	},
	{ 
		id: 1230, 
		title: 'Sewage overflow in residential area', 
		priority: 'High', 
		time: '1 hour ago',
		status: 'Pending',
		assignedDepartment: 'Sanitation',
		aiPredictedDepartment: 'Sanitation',
		aiUrgency: 'High',
		aiConfidence: 90
	},
	{ 
		id: 1229, 
		title: 'Traffic signal malfunction at intersection', 
		priority: 'Medium', 
		time: '3 hours ago',
		status: 'Ongoing',
		eta: '2 hours',
		assignedDepartment: 'Transportation',
		aiPredictedDepartment: 'Transportation',
		aiUrgency: 'Medium',
		aiConfidence: 87
	}
]

export default function Dashboard() {
	const navigate = useNavigate() 
	
	// Get current department from localStorage
	const currentDepartment = localStorage.getItem('department') || 'Sanitation'
	
	// Filter issues by current department
	const filteredIssues = useMemo(() => {
		return mockIssues.filter(issue => 
			issue.assignedDepartment === currentDepartment || 
			issue.aiPredictedDepartment === currentDepartment
		).slice(0, 4) // Show only first 4 issues
	}, [currentDepartment])
	
	const metrics = [
		{ 
			label: 'Total Issues', 
			value: '1,234', 
			change: '+12% from last month',
			trend: 'up',
			icon: AlertTriangle,
			color: 'text-orange-600',
			bgColor: 'bg-orange-50',
			iconColor: 'text-orange-500'
		},
		{ 
			label: 'Pending Tasks', 
			value: '87', 
			change: '-8% from last month',
			trend: 'down',
			icon: Clock,
			color: 'text-yellow-600',
			bgColor: 'bg-yellow-50',
			iconColor: 'text-yellow-500'
		},
		{ 
			label: 'Resolved Today', 
			value: '45', 
			change: '+23% from last month',
			trend: 'up',
			icon: CheckCircle,
			color: 'text-green-600',
			bgColor: 'bg-green-50',
			iconColor: 'text-green-500'
		},
		{ 
			label: 'Active Departments', 
			value: '12', 
			change: '+2% from last month',
			trend: 'up',
			icon: Users,
			color: 'text-blue-600',
			bgColor: 'bg-blue-50',
			iconColor: 'text-blue-500'
		},
	]

	const quickActions = [
		{ label: 'Report Issue', icon: AlertTriangle, color: 'bg-green-600 hover:bg-green-700', textColor: 'text-white' },
		{ label: 'Add Task', icon: Plus, color: 'bg-white hover:bg-gray-50', textColor: 'text-gray-700', border: 'border border-gray-200' },
		{ label: 'Team Status', icon: Users, color: 'bg-white hover:bg-gray-50', textColor: 'text-gray-700', border: 'border border-gray-200' },
		{ label: 'Analytics', icon: BarChart3, color: 'bg-white hover:bg-gray-50', textColor: 'text-gray-700', border: 'border border-gray-200' },
	]

	const getPriorityColor = (priority) => {
		switch (priority) {
			case 'High': return 'bg-red-100 text-red-800'
			case 'Medium': return 'bg-yellow-100 text-yellow-800'
			case 'Low': return 'bg-green-100 text-green-800'
			default: return 'bg-gray-100 text-gray-800'
		}
	}

	const getStatusColor = (status) => {
		switch (status) {
			case 'Pending': return 'bg-gray-100 text-gray-800'
			case 'Ongoing': return 'bg-blue-100 text-blue-800'
			case 'Resolved': return 'bg-green-100 text-green-800'
			default: return 'bg-gray-100 text-gray-800'
		}
	}

	const getUrgencyColor = (urgency) => {
		switch (urgency) {
			case 'High': return 'text-red-600'
			case 'Medium': return 'text-yellow-600'
			case 'Low': return 'text-green-600'
			default: return 'text-gray-600'
		}
	}

	return (
		<div className="space-y-6">
			{/* Header */}
			<div className="mb-8">
				<h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard Overview</h1>
				<p className="text-gray-600">Monitor your department's performance and track civic operations in real-time.</p>
			</div>

			{/* Metrics Cards */}
			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
				{metrics.map((metric, index) => {
					const Icon = metric.icon
					const TrendIcon = metric.trend === 'up' ? ArrowUp : ArrowDown
					const trendColor = metric.trend === 'up' ? 'text-green-600' : 'text-red-600'
					
					// Define navigation paths for each metric
					const getNavigationPath = (label) => {
						switch (label) {
							case 'Total Issues': return '/reports'
							case 'Pending Tasks': return '/reports?status=Open'
							case 'Resolved Today': return '/reports?status=Resolved'
							case 'Active Departments': return '/analytics'
							default: return '/reports'
						}
					}
					
					return (
						<button
							key={index}
							onClick={() => navigate(getNavigationPath(metric.label))}
							className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md hover:border-blue-300 transition-all duration-200 text-left w-full group"
						>
							<div className="flex items-center justify-between mb-4">
								<div className={`p-3 rounded-lg ${metric.bgColor} group-hover:scale-110 transition-transform duration-200`}>
									<Icon className={`w-6 h-6 ${metric.iconColor}`} />
								</div>
								<div className={`flex items-center gap-1 text-sm ${trendColor}`}>
									<TrendIcon className="w-4 h-4" />
									<span>{metric.change}</span>
								</div>
							</div>
							<div className={`text-3xl font-bold ${metric.color} mb-1 group-hover:scale-105 transition-transform duration-200`}>{metric.value}</div>
							<div className="text-sm text-gray-600 group-hover:text-gray-800 transition-colors duration-200">{metric.label}</div>
						</button>
					)
				})}
			</div>

			{/* Main Content Grid */}
			<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
				{/* Recent Issues - 2 columns */}
				<div className="lg:col-span-2 bg-white rounded-lg shadow-sm border border-gray-200 p-6">
					<div className="flex items-center justify-between mb-6">
						<div className="flex items-center gap-3">
							<div className="p-2 bg-orange-50 rounded-lg">
								<AlertTriangle className="w-5 h-5 text-orange-600" />
							</div>
							<h2 className="text-xl font-semibold text-gray-900">AI Predicted Urgency</h2>
							<span className="text-sm text-gray-500">({currentDepartment})</span>
						</div>
						<button 
							onClick={() => navigate('/reports')}
							className="text-blue-600 hover:text-blue-700 font-medium text-sm"
						>
							View All Issues
						</button>
					</div>
					
					<div className="space-y-4">
						{filteredIssues.length > 0 ? (
							filteredIssues.map((issue) => (
								<div key={issue.id} className="p-4 border border-gray-100 rounded-lg hover:bg-gray-50 transition-colors">
									<div className="flex items-start justify-between mb-3">
										<div className="flex-1">
											<h3 className="font-medium text-gray-900 mb-1">{issue.title}</h3>
											<div className="flex items-center gap-4 text-sm text-gray-500 mb-2">
												<span>Issue #{issue.id}</span>
												<span>•</span>
												<span>Reported {issue.time}</span>
											</div>
											<div className="flex items-center gap-2 mb-2">
												<span className="text-sm text-gray-600">Status:</span>
												<span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(issue.status)}`}>
													{issue.status}
												</span>
												{issue.status === 'Ongoing' && issue.eta && (
													<>
														<span className="text-gray-400">•</span>
														<span className="text-sm text-blue-600 font-medium">ETA: {issue.eta}</span>
													</>
												)}
											</div>
										</div>
										<span className={`px-3 py-1 rounded-full text-xs font-medium ${getPriorityColor(issue.priority)}`}>
											{issue.priority}
										</span>
									</div>
									
									{/* AI Insights Badge */}
									<div className="flex items-center gap-2">
										<Bot className="w-4 h-4 text-blue-500" />
										<span className="text-xs text-gray-600">AI:</span>
										<span className="text-xs text-gray-700">Suggested - {issue.aiPredictedDepartment}</span>
										<span className="text-gray-400">|</span>
										<span className={`text-xs font-medium ${getUrgencyColor(issue.aiUrgency)}`}>
											{issue.aiUrgency} ({issue.aiConfidence}%)
										</span>
									</div>
								</div>
							))
						) : (
							<div className="text-center py-8 text-gray-500">
								<AlertTriangle className="w-12 h-12 mx-auto mb-3 text-gray-300" />
								<p>No issues assigned to {currentDepartment}</p>
								<p className="text-sm">Issues will appear here when assigned to your department</p>
							</div>
						)}
					</div>
				</div>

				{/* Quick Actions - 1 column */}
				<div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
					<div className="flex items-center gap-3 mb-6">
						<div className="p-2 bg-blue-50 rounded-lg">
							<FileText className="w-5 h-5 text-blue-600" />
						</div>
						<h2 className="text-xl font-semibold text-gray-900">Quick Actions</h2>
					</div>
					
					<div className="grid grid-cols-2 gap-3">
						{quickActions.map((action, index) => {
							const Icon = action.icon
							return (
								<button
									key={index}
									className={`p-4 rounded-lg text-center transition-all duration-200 ${action.color} ${action.textColor} ${action.border || ''}`}
								>
									<Icon className="w-6 h-6 mx-auto mb-2" />
									<div className="text-sm font-medium">{action.label}</div>
								</button>
							)
						})}
					</div>
				</div>
			</div>
		</div>
	)
}
