import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';
import { ALL_PERMISSIONS, ROLE_PERMISSIONS } from '@cmos/shared';

const prisma = new PrismaClient();

const ROLES: Record<string, string> = {
  church_admin: 'Church Admin',
  ministry_admin: 'Ministry Admin',
  worship_leader: 'Worship Leader',
  executive: 'Executive',
  cell_leader: 'Small Group Leader',
  teacher: 'Teacher',
  newcomer_manager: 'New Family Manager',
  finance_manager: 'Finance Manager',
  event_manager: 'Event Manager',
  prayer_coordinator: 'Prayer Coordinator',
  media_team: 'Media Team',
  member: 'Member',
  collaborator: 'Collaborator',
};

const DEMO_PASSWORD = 'Demo1234!';

async function seedPermissionsAndRoles(): Promise<void> {
  for (const perm of ALL_PERMISSIONS) {
    await prisma.permission.upsert({
      where: { code: perm.code },
      create: perm,
      update: { resource: perm.resource, action: perm.action },
    });
  }

  for (const [code, name] of Object.entries(ROLES)) {
    const role = await prisma.role.upsert({
      where: { code },
      create: { code, name },
      update: { name },
    });

    const permissionCodes =
      ROLE_PERMISSIONS[code as keyof typeof ROLE_PERMISSIONS];
    const permissions = await prisma.permission.findMany({
      where: { code: { in: [...permissionCodes] } },
    });

    await prisma.rolePermission.deleteMany({ where: { roleId: role.id } });
    await prisma.rolePermission.createMany({
      data: permissions.map((p) => ({
        roleId: role.id,
        permissionId: p.id,
      })),
    });
  }
}

async function seedDemoTenant(): Promise<void> {
  const passwordHash = await bcrypt.hash(DEMO_PASSWORD, 12);

  const tenant = await prisma.tenant.upsert({
    where: { slug: 'demo-church' },
    create: {
      name: '데모 교회',
      slug: 'demo-church',
      planType: 'church',
      status: 'active',
    },
    update: { name: '데모 교회' },
  });

  await prisma.subscription.upsert({
    where: { tenantId: tenant.id },
    create: {
      tenantId: tenant.id,
      planTier: 'church_standard',
      status: 'active',
      seatCount: 20,
      aiCreditsRemaining: 200,
      enabledModules: ['worship', 'cell', 'newcomer'],
    },
    update: {},
  });

  const worshipDept = await prisma.department.upsert({
    where: { id: '00000000-0000-4000-a000-000000000001' },
    create: {
      id: '00000000-0000-4000-a000-000000000001',
      tenantId: tenant.id,
      type: 'worship',
      name: '예배부',
    },
    update: { name: '예배부' },
  });

  const user = await prisma.user.upsert({
    where: {
      tenantId_email: {
        tenantId: tenant.id,
        email: 'leader@demo.church',
      },
    },
    create: {
      tenantId: tenant.id,
      email: 'leader@demo.church',
      displayName: '데모 예배 리더',
      passwordHash,
      status: 'active',
    },
    update: {
      displayName: '데모 예배 리더',
      passwordHash,
      status: 'active',
    },
  });

  await prisma.department.update({
    where: { id: worshipDept.id },
    data: { leaderUserId: user.id },
  });

  const worshipRole = await prisma.role.findUniqueOrThrow({
    where: { code: 'worship_leader' },
  });
  const cellRole = await prisma.role.findUniqueOrThrow({
    where: { code: 'cell_leader' },
  });

  await prisma.roleAssignment.deleteMany({ where: { userId: user.id } });
  await prisma.roleAssignment.createMany({
    data: [
      { userId: user.id, roleId: worshipRole.id, departmentId: worshipDept.id },
      { userId: user.id, roleId: cellRole.id },
    ],
  });

  const songs = [
    { title: '주님의 집으로', artist: '전통', key: 'G' },
    { title: '은혜', artist: 'Crowder', key: 'D' },
    { title: '온 땅에 전파하리', artist: '전통', key: 'A' },
  ];

  for (const song of songs) {
    const existing = await prisma.song.findFirst({
      where: { tenantId: tenant.id, title: song.title },
    });
    if (!existing) {
      await prisma.song.create({ data: { tenantId: tenant.id, ...song } });
    }
  }

  const serviceDate = new Date('2026-06-08');
  let setlist = await prisma.worshipSetlist.findFirst({
    where: { tenantId: tenant.id, serviceDate },
  });

  if (!setlist) {
    setlist = await prisma.worshipSetlist.create({
      data: {
        tenantId: tenant.id,
        departmentId: worshipDept.id,
        serviceDate,
        status: 'draft',
      },
    });

    const tenantSongs = await prisma.song.findMany({
      where: { tenantId: tenant.id },
      orderBy: { title: 'asc' },
    });

    await prisma.setlistItem.createMany({
      data: tenantSongs.map((song, index) => ({
        setlistId: setlist!.id,
        songId: song.id,
        orderIndex: index,
      })),
    });
  }

  console.log('Demo login: leader@demo.church /', DEMO_PASSWORD);
}

async function main(): Promise<void> {
  await seedPermissionsAndRoles();
  await seedDemoTenant();
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
