/**
 * views personal
 */

type Recommend = {
	title: string;
	msg: string;
	icon: string;
	bg: string;
	iconColor: string;
};


/**
 * views system
 */
// role
declare interface RowRoleType {
	id: string;
	name: string;
	code: string;
	dataScope: string;
	status: boolean;
	resIds: [];
	deptIds: [];
}


declare type TreeType = {
	id: number;
	label: string;
	children?: TreeType[];
};

// user
declare type RowUserType<T = any> = {
	deptId: any;
	deptName: string;
	email: string;
	id: string;
	nickName: string;
	phone: string;
	sex: string;
	status: boolean;
	type: string;
	username: string;
	avatarUrl: string;
	remark: string;
	roleIds: any;
	postIds: any;
	regionId: string;
};

declare interface ConfigType {
	name: string;
	key: string;
	value: string;
	type: string;
}

declare interface DeptType {
	id: string;
	name: string;
	parentId: string;
	parentIds: string;
	phone: string;
	email: string;
	sort: number;
	status: boolean;
	remark: string;
	platformName: string;
}

declare type DeptTreeType = {
	name: string;
	parentId: boolean;
	sort: number;
	id: number | string;
	children?: DeptTreeType[];
};

// dic
type ListType = {
	id: number;
	label: string;
	value: string;
};

declare interface RowDicType {
	id: string;
	label: string;
	value: string;
	type: string;
	sort: number;
	typecn: string;
	status: boolean;
	list: ListType[];
}

declare interface PostType {
	id: string;
	code: string;
	name: string;
	sort: number;
	status: boolean;
}

declare interface MenuType {
	componentName: string;
	httpMethod: string;
	id: string;
	menuCacheFlag: string;
	menuExtFlag: string;
	menuHiddenFlag: string;
	menuIcon: string;
	parentId: string;
	permission: string;
	resSort: number;
	resStatus: boolean;
	routePath: string;
	title: string;
	type: string;
	vuePath: string;
}



declare interface JoblogType {
	id: string;
	name: string;
	jobGroup: string;
	invokeTarget: string;
	jobMessage: string;
	status: string;
	exceptionInfo: string;
	createDate: string;
}
declare interface JobType {
	id: string;
	name: string;
	jobGroup: string;
	invokeTarget: string;
	cronExpression: string;
	misfirePolicy: string;
	concurrent: string;
	status: string;
	remark: string;
}
declare interface GmapplyType {
id:string;
applyName:string;
applyIdcard:string;
applyPhone:string;
applyAddress:string;
burialName:string;
burialIdcard:string;
burialSex:string;
burialAge:string|number;
burialDieReason:string;
burialRescue:string;
burialType:string;
approvalForm:string;
identificationPaper:any;
householdCancellation:any;
applyCertificate:string;
deathCertificate:string;
burialSocialSecurity:any;
burialResidencePermit:any;
instanceId:long;
nodeCode:string;
nodeName:string;
nodeType:integer;
flowStatus:string;
delFlag:string;
additionalHandler: string;
	dateRange: any;
	taskId: string;
	skipType: string;
	message: string;
	newNodeCode: string;
	newFlowStatus: string;
	regionId: string;
}
declare interface GmnumberType {
id:string;
area:string;
rowNum:string;
num:string;
applyId:string;
status:string;
delFlag:string;
}

declare interface GmregionType {
id:string;
name:string;
pid:long;
provinceCode:long;
cityCode:long;
areaCode:long;
streetCode:long;
committeeCode:long;
shortName:string;
cityNo:string;
lat:string;
lng:string;
sort:integer;
level:integer;
delFlag:string;
}