import type { PracticalSubject } from '../../types/syllabus';

export const cloudTestingPractical: PracticalSubject = {
  id: 'cloud-testing-prac',
  order: 8,
  code: 'CCATT',
  shortName: 'Cloud + Testing Lab',
  name: 'Cloud Computing & Testing Tools Practical',
  kind: 'practical',
  vertical: 'Major Practical',
  credits: 2,
  hours: 60,
  totalMarks: 50,
  internalMarks: 20,
  externalMarks: 30,
  examDuration: '2 Hours',
  paperPattern: 'Practical Slip — Q1: Mod 1 Cloud/CloudSim (13M) • Q2: Mod 2 Testing Tools (12M) • Q3: Journal & Viva (5M)',
  accentColor: '#7c3aed',
  badgeColor: '#f3e8ff',
  summary: '12 Cloud & Virtualization labs (VMware ESXi, Xen Server, Hyper-V, CloudSim setup/DC/VM/Scheduling/Cloudlet/Multi-DC/Metrics + SVG CloudSim Architecture) + 10 Software Testing Tools labs (Selenium IDE/RC/WebDriver, AutoIT, TestNG, JUnit, NUnit + JMeter, Cucumber BDD, SoapUI/Postman).',
  textbooks: [
    'CloudSim Official Toolkit — CLOUDS Lab, Univ. of Melbourne (clouds.cis.unimelb.edu.au/cloudsim)',
    'VMware VCA & ESXi Administration Lab Manual',
    'Selenium, TestNG, JUnit, Cucumber & Apache JMeter Official Documentation',
  ],
  modules: [
    {
      moduleNumber: 1,
      title: 'Cloud & Virtualization (12 Practicals)',
      subtitle: 'Type-1 Hypervisors (ESXi, Xen, Hyper-V) & CloudSim Java Simulation Toolkit',
      diagrams: [
        {
          id: 'prac-cloudsim-arch',
          title: 'CloudSim Layered Architecture (Lab 12)',
          caption: 'User Code Layer → CloudSim Simulation Layer → Core Discrete Event Engine → Host JVM.',
        },
      ],
      items: [
        {
          id: 'cc-lab-1',
          number: 1,
          title: 'VMware ESXi Server Installation & VM Creation',
          tool: 'VMware ESXi (Type-1 Hypervisor)',
          aim: 'Install bare-metal VMware ESXi Server, access the Host Client web UI, upload an ISO to datastore, and deploy a Linux/Windows Guest VM.',
          theoryBrief: 'VMware ESXi is a lightweight Type-1 bare-metal hypervisor running directly on server hardware (no host OS), managed remotely via browser-based ESXi Host Client or vCenter Server.',
          steps: [
            'Download VMware ESXi ISO (or run nested inside VMware Workstation with Intel VT-x/AMD-V enabled).',
            'Boot installer → Accept EULA → Select target disk → Set root password → Complete installation & reboot.',
            'Note the assigned management IP on DCUI (e.g., `https://192.168.100.50/ui`).',
            'Open browser → log in as `root` → Storage → Datastore Browser → Upload Ubuntu/Windows ISO.',
            'Virtual Machines → Create / Register VM → Choose OS, vCPU (2), RAM (2048 MB), Thin Provisioned HDD (20 GB), mount ISO, and Power ON.',
          ],
          codeBlocks: [
            {
              title: 'Quick ESXi Host Shell Verification Commands (esxcli)',
              language: 'bash',
              code: `esxcli system version get         # Verify ESXi build/version
esxcli network ip interface ipv4 get  # Check management IP
vim-cmd vmsvc/getallvms           # List registered VMs & VMIDs
esxcli vm process list            # Inspect running VM processes`,
            },
          ],
          expectedOutput: 'ESXi Host Client dashboard displays CPU/RAM usage gauges with newly created Guest VM running and reachable via browser console.',
          vivaQuestions: [
            { q: 'What is Thin vs Thick provisioning on ESXi?', a: 'Thin allocates disk blocks dynamically as data is written; Thick reserves the entire configured disk size immediately.' },
          ],
        },
        {
          id: 'cc-lab-2',
          number: 2,
          title: 'Implementing Virtual Machines on Xen Server (Type-1 Paravirtualization)',
          tool: 'Xen / XCP-ng Server',
          aim: 'Deploy Xen / XCP-ng hypervisor showing Dom0 (control domain) and DomU (guest VMs) using paravirtualization / HVM.',
          theoryBrief: 'Xen separates the privileged management domain (**Dom0**) from isolated unprivileged guest domains (**DomU**). Paravirtualization modifies the guest OS kernel to make efficient hypercalls instead of trapping privileged CPU instructions.',
          steps: [
            'Install XCP-ng / Citrix XenServer ISO on bare-metal server or nested VM with virtualization enabled.',
            'Configure static management IP and root password during setup.',
            'Connect via XenCenter / XCP-ng Center (or SSH into Dom0).',
            'Create Local/ISO Storage Repository, pick OS template, allocate vCPU/RAM/disk, and boot DomU VM.',
            'Verify running domains with `xl list`.',
          ],
          codeBlocks: [
            {
              title: 'Xen Dom0 CLI Verification Commands',
              language: 'bash',
              code: `xl info                    # Hypervisor version, CPU cores, free RAM
xl list                    # Show Dom0 + running DomU guest domains
xe vm-list                 # XCP-ng / XenServer VM UUID listing
xe vm-start vm="UbuntuLab" # Start a guest VM from CLI`,
            },
          ],
          expectedOutput: '`xl list` displays `Domain-0` alongside newly created guest DomU VM with `r-----` / `-b----` state.',
          vivaQuestions: [
            { q: 'What is the difference between Dom0 and DomU in Xen?', a: 'Dom0 is the privileged management VM owning hardware drivers; DomU are isolated unprivileged user guest VMs.' },
          ],
        },
        {
          id: 'cc-lab-3',
          number: 3,
          title: 'Native Virtualization Using Microsoft Hyper-V',
          tool: 'Microsoft Hyper-V (Windows)',
          aim: 'Enable Windows Hyper-V role, create an External/Internal Virtual Switch, and provision a Generation 2 Guest VM.',
          theoryBrief: 'Microsoft Hyper-V is a hardware-assisted Type-1 hypervisor integrated into Windows Pro/Enterprise/Server using a thin parent partition to manage isolated child VM partitions.',
          steps: [
            'Enable hardware virtualization (VT-x / AMD-V) in BIOS/UEFI.',
            'Turn Windows Features On/Off → check **Hyper-V** (Management Tools + Platform) → Reboot.',
            'Open **Hyper-V Manager** → Virtual Switch Manager → Create Virtual Switch (`LabSwitch` — Internal/External).',
            'Click New → Virtual Machine → Select Generation 2 → Assign 2048 MB RAM, attach `LabSwitch`, create 30 GB VHDX, mount OS ISO.',
            'Start VM and connect via Hyper-V Enhanced Session.',
          ],
          codeBlocks: [
            {
              title: 'PowerShell Automation for Hyper-V VM Setup',
              language: 'powershell',
              code: `# Run in Elevated Administrator PowerShell
Enable-WindowsOptionalFeature -Online -FeatureName Microsoft-Hyper-V -All
New-VMSwitch -Name "LabSwitch" -SwitchType Internal
New-VM -Name "Ubuntu-Lab" -MemoryStartupBytes 2GB -Generation 2 -NewVHDPath "C:\\VMs\\ubuntu.vhdx" -NewVHDSizeBytes 25GB -SwitchName "LabSwitch"
Start-VM -Name "Ubuntu-Lab"
Get-VM | Format-Table Name, State, CPUUsage, MemoryAssigned`,
            },
          ],
          expectedOutput: '`Get-VM` lists `Ubuntu-Lab` in `Running` state with 2 GB RAM allocated.',
          vivaQuestions: [
            { q: 'Compare Generation 1 vs Generation 2 VMs in Hyper-V.', a: 'Gen 1 uses legacy BIOS/IDE (supports 32-bit OS); Gen 2 uses UEFI, Secure Boot, SCSI boot, and faster networking.' },
          ],
        },
        {
          id: 'cc-lab-4',
          number: 4,
          title: 'Installation & Setup of CloudSim Environment (JDK + Eclipse + JARs)',
          tool: 'Java JDK + Eclipse + CloudSim 3.0.3',
          aim: 'Install Java JDK, Eclipse IDE, and configure CloudSim libraries to successfully run `CloudSimExample1.java`.',
          theoryBrief: 'CloudSim is a Java discrete-event simulation toolkit developed at CLOUDS Lab (Univ. of Melbourne) allowing researchers to model data centers, hosts, VMs, brokers, and scheduling cheaply without renting live cloud servers.',
          steps: [
            'Install Java JDK 8/11/17 and verify `java -version` and `javac -version` in terminal.',
            'Extract `cloudsim-3.0.3.zip` and `commons-math3-3.6.1.jar`.',
            'Open Eclipse → File → New → Java Project (`CloudSimLab`).',
            'Right-click project → Build Path → Configure Build Path → Libraries → Add External JARs → select `cloudsim-3.0.3.jar` and `commons-math3.jar`.',
            'Copy `CloudSimExample1.java` from `examples/` into `src/` and Run As → Java Application.',
          ],
          codeBlocks: [
            {
              title: 'Verify JDK & Run CloudSim from Command Line',
              language: 'bash',
              code: `java -version
javac -version
# Compile & run directly if skipping Eclipse
javac -cp "libs/cloudsim-3.0.3.jar;libs/commons-math3-3.6.1.jar" CloudSimExample1.java
java -cp ".;libs/cloudsim-3.0.3.jar;libs/commons-math3-3.6.1.jar" CloudSimExample1`,
            },
          ],
          expectedOutput: 'Console prints `CloudSimExample1 finished!` with `Cloudlet ID 0 | STATUS: SUCCESS | Time: 400`.',
          vivaQuestions: [
            { q: 'Why is `commons-math3.jar` required alongside CloudSim?', a: 'CloudSim uses Apache Commons Math for statistical distributions and numerical helpers.' },
          ],
        },
        {
          id: 'cc-lab-5',
          number: 5,
          title: 'Create & Simulate a Cloud Data Center in CloudSim',
          tool: 'CloudSim (Java)',
          aim: 'Programmatically construct a CloudSim `Datacenter` containing Processing Elements (`Pe`), a `Host`, `DatacenterCharacteristics`, and `VmAllocationPolicySimple`.',
          theoryBrief: 'A `Datacenter` represents physical cloud hardware managing one or more `Host` machines; each `Host` owns CPU cores (`Pe` rated in MIPS), RAM, storage, and bandwidth.',
          steps: [
            'Initialize CloudSim engine via `CloudSim.init(numUsers, calendar, traceFlag)`.',
            'Create `List<Pe>` with MIPS capacity (e.g., 1000 MIPS core).',
            'Instantiate `Host` with RAM (2048 MB), storage (1,000,000 MB), bandwidth (10,000), and `VmSchedulerTimeShared`.',
            'Wrap host in `DatacenterCharacteristics` specifying architecture (`x86`), OS (`Linux`), VMM (`Xen`), and per-second cost rates.',
            'Instantiate `Datacenter`, start and stop simulation cleanly.',
          ],
          codeBlocks: [
            {
              title: 'CreateDatacenterDemo.java',
              language: 'java',
              code: `import org.cloudbus.cloudsim.*;
import org.cloudbus.cloudsim.core.CloudSim;
import org.cloudbus.cloudsim.provisioners.*;
import java.util.*;

public class CreateDatacenterDemo {
    public static Datacenter createDatacenter(String name) throws Exception {
        List<Pe> peList = new ArrayList<>();
        peList.add(new Pe(0, new PeProvisionerSimple(1000))); // 1000 MIPS core

        List<Host> hostList = new ArrayList<>();
        hostList.add(new Host(
            0, new RamProvisionerSimple(2048), new BwProvisionerSimple(10000),
            1000000, peList, new VmSchedulerTimeShared(peList)
        ));

        DatacenterCharacteristics chars = new DatacenterCharacteristics(
            "x86", "Linux", "Xen", hostList, 10.0, 3.0, 0.05, 0.001, 0.0
        );
        return new Datacenter(name, chars, new VmAllocationPolicySimple(hostList), new LinkedList<>(), 0);
    }

    public static void main(String[] args) throws Exception {
        CloudSim.init(1, Calendar.getInstance(), false);
        Datacenter dc = createDatacenter("DC_Mumbai_01");
        System.out.println("Created Datacenter: " + dc.getName() + " | Hosts: " + dc.getHostList().size());
        CloudSim.startSimulation();
        CloudSim.stopSimulation();
    }
}`,
            },
          ],
          expectedOutput: '`Created Datacenter: DC_Mumbai_01 | Hosts: 1` followed by clean simulation termination.',
          vivaQuestions: [
            { q: 'What does MIPS stand for in CloudSim?', a: 'Million Instructions Per Second — used to model CPU processing speed.' },
          ],
        },
        {
          id: 'cc-lab-6',
          number: 6,
          title: 'Create Virtual Machines (VMs) in CloudSim',
          tool: 'CloudSim (Java)',
          aim: 'Instantiate multiple VMs with distinct MIPS, RAM, bandwidth, and storage, and submit them through a `DatacenterBroker`.',
          theoryBrief: 'A `DatacenterBroker` acts on behalf of the cloud customer — discovering data centers, submitting VM provisioning requests, and binding Cloudlets to created VMs.',
          steps: [
            'Create `Datacenter` and `DatacenterBroker`.',
            'Instantiate `Vm` objects specifying `vmid, brokerId, mips, pesNumber, ram, bw, size, vmm, cloudletScheduler`.',
            'Call `broker.submitVmList(vmList)`.',
            'Start simulation and verify VM allocation logs inside host.',
          ],
          codeBlocks: [
            {
              title: 'CreateVMsDemo.java',
              language: 'java',
              code: `List<Vm> vmList = new ArrayList<>();
int brokerId = broker.getId();

Vm vm0 = new Vm(0, brokerId, 1000, 1, 512, 1000, 10000, "Xen", new CloudletSchedulerTimeShared());
Vm vm1 = new Vm(1, brokerId, 500,  1, 512, 1000, 10000, "Xen", new CloudletSchedulerSpaceShared());

vmList.add(vm0);
vmList.add(vm1);
broker.submitVmList(vmList);
System.out.println("Submitted " + vmList.size() + " VMs to Broker ID: " + brokerId);`,
            },
          ],
          expectedOutput: 'Logs confirm: `VM #0 has been created in Datacenter #2, Host #0` and `VM #1 has been created`.',
          vivaQuestions: [
            { q: 'What is the role of `DatacenterBroker`?', a: 'It acts as mediator between cloud users and Datacenters to negotiate VM creation and task placement.' },
          ],
        },
        {
          id: 'cc-lab-7',
          number: 7,
          title: 'VM Scheduling in CloudSim (Time-Shared vs Space-Shared)',
          tool: 'CloudSim (Java)',
          aim: 'Compare `VmSchedulerTimeShared` (CPU slicing across VMs) and `VmSchedulerSpaceShared` (dedicated cores per VM) inside a Host.',
          theoryBrief: 'Under **Time-Shared**, multiple VMs share CPU cores simultaneously using time slices. Under **Space-Shared**, each VM gets exclusive dedicated PE cores; extra VMs wait in queue if cores run out.',
          steps: [
            'Create a Host with 2 cores (1000 MIPS each).',
            'Submit 3 VMs (1 core each).',
            'Run Scenario A using `VmSchedulerTimeShared` → all 3 VMs run concurrently sharing MIPS.',
            'Run Scenario B using `VmSchedulerSpaceShared` → 2 VMs run immediately; VM #2 waits until a core frees up!',
          ],
          codeBlocks: [
            {
              title: 'Toggle VM Scheduler Policy',
              language: 'java',
              code: `// Scenario A: Concurrent time-sliced sharing on 2 PEs
VmScheduler timeShared = new VmSchedulerTimeShared(peList);

// Scenario B: Dedicated core allocation (2 VMs max run concurrently on 2 PEs)
VmScheduler spaceShared = new VmSchedulerSpaceShared(peList);

// Pass chosen scheduler into Host constructor:
Host host = new Host(
    0, new RamProvisionerSimple(4096), new BwProvisionerSimple(10000),
    1000000, peList, timeShared // swap with spaceShared to compare!
);`,
            },
          ],
          expectedOutput: 'Time-Shared allocates all 3 VMs simultaneously; Space-Shared throws/queues `Allocation of VM #2 failed by MIPS` when PEs are exhausted.',
          vivaQuestions: [
            { q: 'Which scheduler maximizes CPU utilization under light bursty tasks?', a: 'Time-Shared, since idle cycles of one VM serve others instantly.' },
          ],
        },
        {
          id: 'cc-lab-8',
          number: 8,
          title: 'Cloudlet Creation & Execution in CloudSim',
          tool: 'CloudSim (Java)',
          aim: 'Create user workloads (`Cloudlet` objects with length in MI, input/output file size, and utilization models) and execute them on VMs.',
          theoryBrief: 'A `Cloudlet` models a cloud task/job. Execution time equals `Length (MI) / VM_MIPS` when the task receives full unshared CPU power.',
          steps: [
            'Define `UtilizationModelFull` for CPU, RAM, and Bandwidth.',
            'Instantiate `Cloudlet(id, lengthMI, pesNumber, fileSize, outputSize, uCpu, uRam, uBw)`.',
            'Bind `cloudlet.setUserId(brokerId)` and submit via `broker.submitCloudletList(list)`.',
            'After `CloudSim.stopSimulation()`, print `broker.getCloudletReceivedList()` metrics.',
          ],
          codeBlocks: [
            {
              title: 'CloudletExecutionSnippet.java',
              language: 'java',
              code: `List<Cloudlet> cloudletList = new ArrayList<>();
UtilizationModel um = new UtilizationModelFull();

Cloudlet c0 = new Cloudlet(0, 40000, 1, 300, 300, um, um, um); // 40000 MI
c0.setUserId(broker.getId());
c0.setVmId(vm0.getId());
cloudletList.add(c0);

broker.submitCloudletList(cloudletList);
CloudSim.startSimulation();
CloudSim.stopSimulation();

for (Cloudlet cl : broker.getCloudletReceivedList()) {
    System.out.printf("Cloudlet %d | Status: %s | Time: %.2f | Start: %.2f | Finish: %.2f%n",
        cl.getCloudletId(), cl.getCloudletStatusString(),
        cl.getActualCPUTime(), cl.getExecStartTime(), cl.getFinishTime());
}`,
            },
          ],
          expectedOutput: 'For 40,000 MI on 1,000 MIPS VM → `Time: 40.00 | Start: 0.10 | Finish: 40.10 | Status: SUCCESS`.',
          vivaQuestions: [
            { q: 'How do you calculate theoretical Cloudlet execution time?', a: 'Execution Time = Cloudlet Length (MI) ÷ VM MIPS (assuming 1 PE and full utilization).' },
          ],
        },
        {
          id: 'cc-lab-9',
          number: 9,
          title: 'Task Scheduling Simulation (Round-Robin / FCFS / SJF) in CloudSim',
          tool: 'CloudSim (Java)',
          aim: 'Schedule multiple Cloudlets of varying lengths across VMs using FCFS vs Shortest-Job-First (SJF) ordering and compare finish times.',
          theoryBrief: 'Task scheduling decides which Cloudlet runs on which VM and in what order — directly optimizing makespan, average waiting time, and SLA deadlines.',
          steps: [
            'Create 4 Cloudlets with lengths `[80000, 20000, 50000, 10000]` MI and 2 VMs (1000 MIPS each).',
            'First submit unsorted (FCFS) and record total makespan and average finish time.',
            'Next sort `cloudletList` ascending by `getCloudletLength()` (SJF) and bind round-robin (`vmId = i % vmList.size()`).',
            'Compare average completion time between FCFS and SJF.',
          ],
          codeBlocks: [
            {
              title: 'SJF Sort + Round-Robin Binding',
              language: 'java',
              code: `// Sort Cloudlets shortest-first (SJF)
cloudletList.sort(Comparator.comparingLong(Cloudlet::getCloudletLength));

// Assign Cloudlets across available VMs in Round-Robin order
for (int i = 0; i < cloudletList.size(); i++) {
    int targetVm = vmList.get(i % vmList.size()).getId();
    cloudletList.get(i).setVmId(targetVm);
}
broker.submitCloudletList(cloudletList);`,
            },
          ],
          expectedOutput: 'SJF cuts average waiting/turnaround time markedly compared to sending 80,000 MI first in FCFS.',
          vivaQuestions: [
            { q: 'What is the main drawback of SJF scheduling?', a: 'Long tasks may suffer starvation if short tasks keep arriving continuously.' },
          ],
        },
        {
          id: 'cc-lab-10',
          number: 10,
          title: 'Simulation of Multiple Distributed Data Centers in CloudSim',
          tool: 'CloudSim (Java)',
          aim: 'Simulate two geographically distributed Datacenters (`DC_India`, `DC_Europe`) managed by one `DatacenterBroker` running VMs across both.',
          theoryBrief: 'Multi-region cloud deployments lower user latency, satisfy data sovereignty, and ensure disaster-recovery resilience across independent host pools.',
          steps: [
            'Invoke `createDatacenter("DC_India")` and `createDatacenter("DC_Europe")` with distinct cost characteristics.',
            'Create multiple VMs and Cloudlets.',
            'Run simulation and inspect which Datacenter ID hosted each VM and executed each Cloudlet.',
          ],
          codeBlocks: [
            {
              title: 'Multi-Datacenter Instantiation',
              language: 'java',
              code: `Datacenter dcIndia  = createDatacenter("DC_India");   // Cost/sec = 3.0
Datacenter dcEurope = createDatacenter("DC_Europe");  // Cost/sec = 5.5
System.out.println("Registered DCs: " + dcIndia.getName() + " & " + dcEurope.getName());
// DatacenterBroker automatically queries both DCs to place submitted VMs!`,
            },
          ],
          expectedOutput: 'Table prints `Cloudlet ID`, assigned `Data center ID` (2 or 3), `VM ID`, `Time`, `Start`, and `Finish`.',
          vivaQuestions: [
            { q: 'Why do real cloud apps run across multiple regions?', a: 'Fault tolerance, disaster recovery, lower regional latency, and data residency laws (e.g., RBI India localization).' },
          ],
        },
        {
          id: 'cc-lab-11',
          number: 11,
          title: 'Performance Analysis of Cloud Simulation (Time, CPU, Cost & Utilization)',
          tool: 'CloudSim (Java)',
          aim: 'Extract and tabulate CloudSim performance metrics: Execution Time, Finish Time, Actual CPU Time, Makespan, and Total Compute Cost.',
          theoryBrief: 'Quantitative KPIs validate whether a scheduling policy improves cost-efficiency and SLA turnaround times before deploying on paid AWS/Azure clusters.',
          steps: [
            'Execute simulation with 6+ Cloudlets across 2–3 VMs.',
            'Iterate through `broker.getCloudletReceivedList()` accumulating `actualCPUTime`, max `finishTime` (makespan), and compute cost `actualCPUTime * costPerSec`.',
            'Print formatted summary report comparing Time-Shared vs Space-Shared.',
          ],
          codeBlocks: [
            {
              title: 'PerformanceMetricsAnalyzer.java',
              language: 'java',
              code: `double totalCpu = 0, makespan = 0, totalCost = 0;
double costPerSec = 3.0;

for (Cloudlet cl : broker.getCloudletReceivedList()) {
    double cpu = cl.getActualCPUTime();
    double fin = cl.getFinishTime();
    double cost = cpu * costPerSec;
    totalCpu += cpu;
    totalCost += cost;
    if (fin > makespan) makespan = fin;
    System.out.printf("ID:%d | CPU:%.2fs | Finish:%.2fs | Cost:$%.2f%n",
        cl.getCloudletId(), cpu, fin, cost);
}
System.out.printf("SUMMARY -> Total CPU: %.2fs | Makespan: %.2fs | Total Cost: $%.2f%n",
    totalCpu, makespan, totalCost);`,
            },
          ],
          expectedOutput: 'Console prints per-Cloudlet metrics plus overall Makespan, Total CPU time, and Total Compute Cost.',
          vivaQuestions: [
            { q: 'Define Makespan in cloud scheduling.', a: 'The total elapsed time from the start of the first Cloudlet until the very last Cloudlet finishes.' },
          ],
        },
        {
          id: 'cc-lab-12',
          number: 12,
          title: 'Study of CloudSim Layered Architecture',
          tool: 'Architecture Study',
          aim: 'Analyze and diagram the layered software architecture of CloudSim and explain the responsibility of each layer.',
          theoryBrief: 'CloudSim stacks four clean abstraction layers — User Code → CloudSim Simulation Layer → Core Discrete Event Engine → Host JVM — cleanly separating scheduling logic from physical event timing.',
          diagramId: 'prac-cloudsim-arch',
          steps: [
            'Draw the 4 stacked layers starting from JVM / Host Hardware at the bottom.',
            'Document Core Engine components: `SimEntity`, `SimEvent`, discrete clock queue.',
            'Document Simulation Layer entities: `Datacenter`, `Host`, `Pe`, `Vm`, `DatacenterBroker`, `Cloudlet`, `VmScheduler`, `CloudletScheduler`.',
            'Document User Code Layer where researchers override allocation/scheduling policies and SLA cost metrics.',
          ],
          codeBlocks: [
            {
              title: 'CloudSim Class Hierarchy Reference',
              language: 'text',
              code: `User Code Layer       -> CustomBroker, CustomVmAllocationPolicy, Main Simulation
CloudSim Layer        -> Datacenter, Host, Pe, Vm, Cloudlet, Provisioners, Schedulers
Core Event Engine     -> CloudSim, SimEntity, SimEvent, FutureQueue, DeferredQueue
Runtime Platform      -> Java Virtual Machine (JVM) + Host Operating System`,
            },
          ],
          expectedOutput: 'Complete labeled SVG/journal architecture diagram with responsibilities of all 4 CloudSim layers.',
          vivaQuestions: [
            { q: 'What simulation paradigm powers CloudSim’s core engine?', a: 'Discrete-Event Simulation (DES) driven by a time-ordered event queue (`SimEvent`).' },
          ],
        },
      ],
    },
    {
      moduleNumber: 2,
      title: 'Software Testing Tools (10 Practicals — Syllabus 13–22)',
      subtitle: 'Selenium IDE/RC/WebDriver, JUnit, AutoIT, TestNG, NUnit, Apache JMeter, Cucumber BDD & SoapUI/Postman',
      diagrams: [
        {
          id: 'prac-selenium-cucumber',
          title: 'Cucumber BDD + Selenium WebDriver Execution Pipeline',
          caption: 'Plain-English Gherkin `.feature` scenarios bind to Java step definitions driving WebDriver and assertions.',
        },
      ],
      items: [
        {
          id: 'tt-lab-13',
          number: 13,
          syllabusNumber: '13',
          title: 'Selenium IDE — Record Login Test, Add Assertions & Export to Java',
          tool: 'Selenium IDE (Browser Extension)',
          aim: 'Install Selenium IDE in Chrome/Edge/Firefox, record a web login scenario, insert text/element assertions, and export to JUnit/Java.',
          theoryBrief: 'Selenium IDE is a codeless record-and-playback browser extension ideal for rapid smoke tests and generating starter WebDriver scripts.',
          steps: [
            'Install **Selenium IDE** extension from Chrome Web Store / Firefox Add-ons.',
            'Create new project (`LoginDemo`), set Base URL (e.g., `https://the-internet.herokuapp.com/login`).',
            'Click **Record (REC)** → enter username `tomsmith`, password `SuperSecretPassword!`, click Login → Stop recording.',
            'Insert `assert text` command verifying flash banner contains `"You logged into a secure area!"`.',
            'Replay test (`Run current test`) → confirm green pass log.',
            'Click 3-dots on test → **Export → Java JUnit** → save `.java` file.',
          ],
          codeBlocks: [
            {
              title: 'Exported Selenium IDE JUnit Test (Sample)',
              language: 'java',
              code: `driver.get("https://the-internet.herokuapp.com/login");
driver.findElement(By.id("username")).sendKeys("tomsmith");
driver.findElement(By.id("password")).sendKeys("SuperSecretPassword!");
driver.findElement(By.cssSelector("button[type='submit']")).click();
String msg = driver.findElement(By.id("flash")).getText();
assertTrue(msg.contains("You logged into a secure area!"));`,
            },
          ],
          expectedOutput: 'All Selenium IDE steps turn green with assertion verified and `.java` file exported cleanly.',
          vivaQuestions: [
            { q: 'State one major limitation of Selenium IDE.', a: 'It cannot handle complex loops, database validations, or conditional business logic easily compared to WebDriver.' },
          ],
        },
        {
          id: 'tt-lab-14',
          number: 14,
          syllabusNumber: '14',
          title: 'Selenium RC — Setup & Registration Form Automation',
          tool: 'Selenium RC (Legacy Server)',
          aim: 'Set up the legacy Selenium RC server-proxy model and automate a registration form filling script.',
          theoryBrief: 'Selenium RC (Remote Control / v1) launched a Java proxy server injecting JavaScript (`Selenium Core`) into browsers to bypass Same-Origin Policy — later superseded by native WebDriver (v2/v3/v4).',
          steps: [
            'Start standalone RC server jar via CLI: `java -jar selenium-server-standalone.jar -port 4444`.',
            'Instantiate `DefaultSelenium("localhost", 4444, "*firefox", baseUrl)`.',
            'Call `start()`, `open()`, `type()` for Name/Email/Password, `click()` Submit, and `waitForPageToLoad()`.',
            'Verify confirmation message using `isTextPresent()` and stop session.',
          ],
          codeBlocks: [
            {
              title: 'RegistrationFormRC.java (Conceptual Legacy API)',
              language: 'java',
              code: `import com.thoughtworks.selenium.DefaultSelenium;

public class RegistrationFormRC {
    public static void main(String[] args) {
        DefaultSelenium sel = new DefaultSelenium("localhost", 4444, "*chrome", "http://localhost:8080");
        sel.start();
        sel.open("/register");
        sel.type("id=fullName", "Aarav Mehta");
        sel.type("id=email", "aarav@example.edu");
        sel.type("id=password", "Pass@2026");
        sel.click("id=btnRegister");
        sel.waitForPageToLoad("30000");
        System.out.println("Registered? " + sel.isTextPresent("Registration Successful"));
        sel.stop();
    }
}`,
            },
          ],
          expectedOutput: 'Proxy server executes browser actions and prints `Registered? true` (note: modern projects use WebDriver directly).',
          vivaQuestions: [
            { q: 'How does Selenium WebDriver improve over Selenium RC?', a: 'WebDriver talks natively to browser drivers via W3C WebDriver protocol without needing an intermediate JS-injecting RC server proxy.' },
          ],
        },
        {
          id: 'tt-lab-15',
          number: 15,
          syllabusNumber: '15',
          title: 'Creating JUnit Tests in Eclipse (Web Search Verification)',
          tool: 'Eclipse + JUnit + WebDriver',
          aim: 'Configure a Java Maven/JUnit project in Eclipse and run a JUnit test verifying search functionality on a web page.',
          theoryBrief: 'JUnit organizes automated assertions inside `@Before`, `@Test`, and `@After` methods and integrates directly into Eclipse’s red/green test runner bar.',
          steps: [
            'Eclipse → New → Maven Project (add `junit` and `selenium-java` dependencies in `pom.xml`).',
            'Create `SearchTest.java` under `src/test/java`.',
            'Open browser in `@Before`, type query and hit ENTER in `@Test`, assert title/results contain keyword, quit in `@After`.',
            'Right-click class → Run As → **JUnit Test**.',
          ],
          codeBlocks: [
            {
              title: 'SearchTest.java',
              language: 'java',
              code: `import org.junit.*;
import org.openqa.selenium.*;
import org.openqa.selenium.chrome.ChromeDriver;
import static org.junit.Assert.*;

public class SearchTest {
    private WebDriver driver;

    @Before
    public void setUp() { driver = new ChromeDriver(); }

    @Test
    public void testSearchFunctionality() {
        driver.get("https://www.wikipedia.org");
        WebElement box = driver.findElement(By.id("searchInput"));
        box.sendKeys("Software testing", Keys.ENTER);
        assertTrue(driver.getTitle().toLowerCase().contains("software testing"));
    }

    @After
    public void tearDown() { if (driver != null) driver.quit(); }
}`,
            },
          ],
          expectedOutput: 'Eclipse JUnit bar displays **Green** (`Runs: 1/1 | Errors: 0 | Failures: 0`).',
          vivaQuestions: [
            { q: 'What is the difference between `driver.close()` and `driver.quit()`?', a: '`close()` closes only the active tab/window; `quit()` terminates the entire browser session and WebDriver process.' },
          ],
        },
        {
          id: 'tt-lab-16',
          number: 16,
          syllabusNumber: '16',
          title: 'Selenium WebDriver — Checkout Automation, Waits & Screenshots',
          tool: 'Selenium WebDriver 4 (Java)',
          aim: 'Automate an e-commerce checkout flow using Explicit/Implicit waits for dynamic elements and capture PNG screenshots at every step.',
          theoryBrief: 'Explicit Waits (`WebDriverWait` + `ExpectedConditions`) pause cleanly until specific dynamic elements become clickable — avoiding brittle `Thread.sleep()` delays.',
          steps: [
            'Initialize `ChromeDriver` with implicit wait (`Duration.ofSeconds(5)`) and `WebDriverWait(driver, Duration.ofSeconds(10))`.',
            'Log in (`standard_user` / `secret_sauce` on `saucedemo.com`), add item to cart, open cart, fill checkout details, complete order.',
            'Write helper `takeShot(driver, stepName)` saving PNG via `TakesScreenshot`.',
            'Verify `"Thank you for your order!"` header.',
          ],
          codeBlocks: [
            {
              title: 'CheckoutWebDriverTest.java',
              language: 'java',
              code: `import org.openqa.selenium.*;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.support.ui.*;
import java.io.File;
import java.nio.file.*;
import java.time.Duration;

public class CheckoutWebDriverTest {
    static void snap(WebDriver d, String name) throws Exception {
        File src = ((TakesScreenshot) d).getScreenshotAs(OutputType.FILE);
        Files.copy(src.toPath(), Paths.get("screenshots/" + name + ".png"), StandardCopyOption.REPLACE_EXISTING);
    }

    public static void main(String[] args) throws Exception {
        Files.createDirectories(Paths.get("screenshots"));
        WebDriver driver = new ChromeDriver();
        driver.manage().timeouts().implicitlyWait(Duration.ofSeconds(5));
        WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(10));

        try {
            driver.get("https://www.saucedemo.com");
            driver.findElement(By.id("user-name")).sendKeys("standard_user");
            driver.findElement(By.id("password")).sendKeys("secret_sauce");
            driver.findElement(By.id("login-button")).click();
            snap(driver, "01_inventory");

            wait.until(ExpectedConditions.elementToBeClickable(By.id("add-to-cart-sauce-labs-backpack"))).click();
            driver.findElement(By.className("shopping_cart_link")).click();
            snap(driver, "02_cart");

            driver.findElement(By.id("checkout")).click();
            driver.findElement(By.id("first-name")).sendKeys("Riya");
            driver.findElement(By.id("last-name")).sendKeys("Sharma");
            driver.findElement(By.id("postal-code")).sendKeys("400064");
            driver.findElement(By.id("continue")).click();
            driver.findElement(By.id("finish")).click();
            snap(driver, "03_confirmation");
            System.out.println("Done: " + driver.findElement(By.className("complete-header")).getText());
        } finally {
            driver.quit();
        }
    }
}`,
            },
          ],
          expectedOutput: 'Saves `01_inventory.png`, `02_cart.png`, `03_confirmation.png` and prints `Done: Thank you for your order!`.',
          vivaQuestions: [
            { q: 'Which wait is smarter: Implicit Wait or Explicit Wait?', a: 'Explicit Wait targets a specific condition (clickable/visible) on one element with polling, giving far better precision.' },
          ],
        },
        {
          id: 'tt-lab-17',
          number: 17,
          syllabusNumber: '17',
          title: 'Handling Native File Upload Dialog Using AutoIT + Selenium WebDriver',
          tool: 'AutoIT v3 + Selenium (Windows)',
          aim: 'Write and compile an AutoIT script (`.au3` → `.exe`) automating the Windows OS File Open dialog, then invoke it from Selenium WebDriver.',
          theoryBrief: 'Selenium controls only HTML DOM elements inside browsers — native OS dialogs ("Choose File") lie outside the DOM and require AutoIT automation on Windows (or `sendKeys(path)` on `<input type="file">`).',
          steps: [
            'Install **AutoIT v3** + **SciTE Script Editor** on Windows.',
            'Inspect native Open dialog using AutoIT Window Info (`Edit1` = filename box, `Button1` = Open).',
            'Write `upload.au3`, compile to `upload.exe` via Tools → Compile (`Aut2Exe`).',
            'In Selenium Java, click the upload button, pause briefly, execute `Runtime.getRuntime().exec("upload.exe")`, and assert uploaded filename appears.',
          ],
          codeBlocks: [
            {
              title: 'upload.au3 (AutoIT Script)',
              language: 'text',
              code: `ControlFocus("Open", "", "Edit1")
ControlSetText("Open", "", "Edit1", "C:\\LabFiles\\sample_resume.pdf")
ControlClick("Open", "", "Button1")`,
            },
            {
              title: 'Invoke Compiled upload.exe from Java WebDriver',
              language: 'java',
              code: `driver.get("https://the-internet.herokuapp.com/upload");
driver.findElement(By.id("file-upload")).click();
Thread.sleep(1000); // allow native dialog to appear
Process proc = Runtime.getRuntime().exec("C:\\\\LabFiles\\\\upload.exe");
proc.waitFor();
driver.findElement(By.id("file-submit")).click();`,
            },
          ],
          expectedOutput: 'Windows Open dialog auto-populates path, clicks Open, submits form, and displays `"File Uploaded!"`.',
          vivaQuestions: [
            { q: 'Why can’t Selenium click inside the Windows File Open dialog directly?', a: 'Because native OS dialogs are rendered by Windows Explorer outside the browser DOM.' },
          ],
        },
        {
          id: 'tt-lab-18',
          number: 18,
          syllabusNumber: '18',
          title: 'Setting Up TestNG Framework (Annotations & testng.xml)',
          tool: 'TestNG (Java / Eclipse / IntelliJ)',
          aim: 'Create a TestNG test suite demonstrating lifecycle annotations (`@BeforeClass`, `@BeforeMethod`, `@Test`, `@AfterMethod`, `@AfterClass`) and configure `testng.xml`.',
          theoryBrief: 'TestNG extends JUnit with priority ordering, grouping, parallel execution, parameterization, data providers, and rich HTML test reports (`test-output/index.html`).',
          steps: [
            'Install TestNG plugin or add `org.testng:testng` dependency in `pom.xml`.',
            'Write `WebAppTestNG.java` using priority-ordered `@Test` methods plus setup/teardown hooks.',
            'Create `testng.xml` suite file and run via Right-click → Run As → **TestNG Suite**.',
            'Inspect execution order in console and HTML report under `test-output/`.',
          ],
          codeBlocks: [
            {
              title: 'WebAppTestNG.java',
              language: 'java',
              code: `import org.testng.Assert;
import org.testng.annotations.*;

public class WebAppTestNG {
    @BeforeClass  public void setupClass()  { System.out.println("[BeforeClass] Launch Suite"); }
    @BeforeMethod public void setupMethod() { System.out.println("  [BeforeMethod] Open Home"); }

    @Test(priority = 1)
    public void verifyTitle() {
        Assert.assertEquals("Portal".length(), 6);
        System.out.println("    [Test 1] Title verified");
    }

    @Test(priority = 2)
    public void verifyLogin() {
        Assert.assertTrue(true);
        System.out.println("    [Test 2] Login verified");
    }

    @AfterMethod public void tearMethod() { System.out.println("  [AfterMethod] Clear Session"); }
    @AfterClass  public void tearClass()  { System.out.println("[AfterClass] Close Suite"); }
}`,
            },
            {
              title: 'testng.xml',
              language: 'xml',
              code: `<!DOCTYPE suite SYSTEM "https://testng.org/testng-1.0.dtd">
<suite name="TYBScIT_Suite" parallel="false">
  <test name="SmokeTests">
    <classes>
      <class name="WebAppTestNG"/>
    </classes>
  </test>
</suite>`,
            },
          ],
          expectedOutput: 'Console prints exact lifecycle sequence: `BeforeClass → BeforeMethod → Test 1 → AfterMethod → BeforeMethod → Test 2 → AfterMethod → AfterClass`.',
          vivaQuestions: [
            { q: 'State two advantages of TestNG over basic JUnit.', a: 'Built-in HTML reports, `@DataProvider`, priority/dependency (`dependsOnMethods`), and XML suite grouping.' },
          ],
        },
        {
          id: 'tt-lab-19',
          number: 19,
          syllabusNumber: '19',
          title: 'Unit Testing a Java Calculator Class with JUnit',
          tool: 'JUnit 5 / Eclipse',
          aim: 'Write a Java `Calculator` class (`add`, `sub`, `mul`, `div`) and verify positive, negative, and divide-by-zero exception scenarios with JUnit assertions.',
          theoryBrief: 'Unit testing isolates individual methods to verify expected outputs and boundary exceptions early before integration.',
          steps: [
            'Create `Calculator.java` throwing `ArithmeticException` when dividing by `0`.',
            'Create `CalculatorTest.java` testing `assertEquals` and `assertThrows`.',
            'Execute JUnit runner and verify 5/5 tests pass green.',
          ],
          codeBlocks: [
            {
              title: 'Calculator.java & CalculatorTest.java',
              language: 'java',
              code: `public class Calculator {
    public int add(int a, int b) { return a + b; }
    public int sub(int a, int b) { return a - b; }
    public int mul(int a, int b) { return a * b; }
    public double div(double a, double b) {
        if (b == 0) throw new ArithmeticException("Cannot divide by zero");
        return a / b;
    }
}

// --- CalculatorTest.java (JUnit 5) ---
import org.junit.jupiter.api.*;
import static org.junit.jupiter.api.Assertions.*;

public class CalculatorTest {
    private Calculator calc;
    @BeforeEach void init() { calc = new Calculator(); }

    @Test void testAdd() { assertEquals(15, calc.add(10, 5)); }
    @Test void testSub() { assertEquals(5, calc.sub(10, 5)); }
    @Test void testMul() { assertEquals(50, calc.mul(10, 5)); }
    @Test void testDiv() { assertEquals(2.5, calc.div(5, 2), 0.0001); }
    @Test void testDivByZero() {
        assertThrows(ArithmeticException.class, () -> calc.div(10, 0));
    }
}`,
            },
          ],
          expectedOutput: 'All 5 JUnit tests pass green including exception test for divide-by-zero.',
          vivaQuestions: [
            { q: 'Why pass a delta (`0.0001`) when asserting floating-point doubles?', a: 'IEEE-754 binary floats can have tiny rounding errors like `0.30000000000000004`.' },
          ],
        },
        {
          id: 'tt-lab-20',
          number: 20,
          syllabusNumber: '20',
          title: 'Unit Testing with NUnit (.NET) & Load Testing with Apache JMeter',
          tool: 'NUnit (.NET C#) + Apache JMeter',
          aim: '(a) Test a C# `AuthService` login/logout class using NUnit positive & negative cases. (b) Simulate concurrent web users in Apache JMeter and analyze Throughput & Latency.',
          theoryBrief: 'NUnit provides `[TestFixture]` and `[Test]` unit tests for .NET apps. Apache JMeter simulates hundreds of concurrent virtual threads hitting HTTP endpoints to spot bottlenecks before production crashes.',
          steps: [
            'Part A (NUnit): Create `AuthService.cs` + NUnit project (`dotnet new nunit`), write positive/negative `[Test]` methods, run `dotnet test`.',
            'Part B (JMeter): Launch `jmeter.bat` → Right-click Test Plan → Add **Thread Group** (50 Users, Ramp-Up 10s, Loop 3).',
            'Add Sampler → **HTTP Request** (Server: `example.com`, Path: `/`).',
            'Add Listeners: **View Results Tree**, **Summary Report**, and **Aggregate Report** → Run Test → inspect Avg Response Time, Error %, Throughput (req/sec).',
          ],
          codeBlocks: [
            {
              title: 'AuthServiceTests.cs (NUnit)',
              language: 'csharp',
              code: `using NUnit.Framework;

public class AuthService {
    public bool IsLoggedIn { get; private set; }
    public bool Login(string user, string pass) {
        if (user == "admin" && pass == "Secret@123") { IsLoggedIn = true; return true; }
        return false;
    }
    public void Logout() => IsLoggedIn = false;
}

[TestFixture]
public class AuthServiceTests {
    private AuthService _auth = null!;
    [SetUp] public void Setup() => _auth = new AuthService();

    [Test] public void Login_ValidCredentials_ReturnsTrue() {
        Assert.That(_auth.Login("admin", "Secret@123"), Is.True);
        Assert.That(_auth.IsLoggedIn, Is.True);
    }
    [Test] public void Login_WrongPassword_ReturnsFalse() {
        Assert.That(_auth.Login("admin", "wrong"), Is.False);
        Assert.That(_auth.IsLoggedIn, Is.False);
    }
    [Test] public void Logout_ResetsSession() {
        _auth.Login("admin", "Secret@123");
        _auth.Logout();
        Assert.That(_auth.IsLoggedIn, Is.False);
    }
}`,
            },
          ],
          expectedOutput: '`dotnet test`: Passed 3/3. JMeter Summary Report: 150 Samples, Avg Latency ~120ms, Error % = 0.00%, Throughput reported in req/sec.',
          vivaQuestions: [
            { q: 'What is Ramp-Up Period in a JMeter Thread Group?', a: 'The total seconds JMeter takes to gradually start all virtual threads (e.g., 50 users over 10s = 5 users/sec).' },
          ],
        },
        {
          id: 'tt-lab-21',
          number: 21,
          syllabusNumber: '21',
          title: 'Behavior-Driven Development (BDD) with Cucumber (Gherkin + Java)',
          tool: 'Cucumber + Selenium WebDriver',
          aim: 'Write a human-readable Gherkin `.feature` file using `Given-When-Then` and bind each line to Java Step Definitions controlling Selenium.',
          theoryBrief: 'BDD bridges Business Analysts, Developers, and QA by expressing acceptance tests in plain English Gherkin syntax that executes directly as automated code.',
          steps: [
            'Add `cucumber-java` and `cucumber-junit` dependencies in Maven `pom.xml`.',
            'Create `src/test/resources/login.feature` describing scenarios with `Feature`, `Scenario`, `Given`, `When`, `Then`.',
            'Implement matching `@Given`, `@When`, `@Then` methods in `LoginSteps.java`.',
            'Create `TestRunner.java` annotated with `@CucumberOptions` and run as JUnit.',
          ],
          codeBlocks: [
            {
              title: 'login.feature (Gherkin)',
              language: 'text',
              code: `Feature: User Login Verification

  Scenario: Successful login with valid credentials
    Given the user opens the login page
    When the user enters username "tomsmith" and password "SuperSecretPassword!"
    And clicks the login button
    Then the secure dashboard message should be visible`,
            },
            {
              title: 'LoginSteps.java (Glue Step Definitions)',
              language: 'java',
              code: `import io.cucumber.java.en.*;
import org.openqa.selenium.*;
import org.openqa.selenium.chrome.ChromeDriver;
import static org.junit.Assert.*;

public class LoginSteps {
    WebDriver driver;

    @Given("the user opens the login page")
    public void openLogin() {
        driver = new ChromeDriver();
        driver.get("https://the-internet.herokuapp.com/login");
    }

    @When("the user enters username {string} and password {string}")
    public void enterCreds(String u, String p) {
        driver.findElement(By.id("username")).sendKeys(u);
        driver.findElement(By.id("password")).sendKeys(p);
    }

    @And("clicks the login button")
    public void clickLogin() { driver.findElement(By.cssSelector("button[type='submit']")).click(); }

    @Then("the secure dashboard message should be visible")
    public void verifyMsg() {
        String txt = driver.findElement(By.id("flash")).getText();
        assertTrue(txt.contains("You logged into a secure area!"));
        driver.quit();
    }
}`,
            },
          ],
          expectedOutput: '1 Scenario (1 passed), 4 Steps (4 passed) in Cucumber JUnit runner output.',
          vivaQuestions: [
            { q: 'What do `Given`, `When`, and `Then` represent in Gherkin?', a: '`Given` = precondition setup, `When` = user action, `Then` = expected verifiable outcome.' },
          ],
        },
        {
          id: 'tt-lab-22',
          number: 22,
          syllabusNumber: '22',
          title: 'REST API Functional & Load Testing with Postman / SoapUI',
          tool: 'Postman & SoapUI',
          aim: 'Validate REST GET/POST endpoints, HTTP status codes, JSON payload schemas, response time SLAs, and run concurrent Load Tests in SoapUI.',
          theoryBrief: 'API testing validates backend contracts directly — faster and more reliable than UI automation — catching status errors, missing JSON keys, and scaling bottlenecks early.',
          steps: [
            'In **Postman** / **SoapUI**, create a REST Project pointing to `https://jsonplaceholder.typicode.com`.',
            'Test `GET /posts/1` asserting HTTP `200`, JSON contains `userId`, `title`, and latency `< 800ms`.',
            'Test `POST /posts` sending JSON body asserting HTTP `201 Created` and echoed title.',
            'In **SoapUI**: Right-click TestCase → New **LoadTest** → Set Threads = 10, Limit = 30s, Strategy = Simple → Execute and analyze `min/avg/max` ms & TPS (transactions/sec).',
          ],
          codeBlocks: [
            {
              title: 'Postman Tests Script (JavaScript Assertions)',
              language: 'javascript',
              code: `// GET https://jsonplaceholder.typicode.com/posts/1
pm.test("Status code is 200 OK", () => {
    pm.response.to.have.status(200);
});

pm.test("Response time under 800ms", () => {
    pm.expect(pm.response.responseTime).to.be.below(800);
});

pm.test("Valid JSON payload fields", () => {
    const body = pm.response.json();
    pm.expect(body).to.have.property("id", 1);
    pm.expect(body).to.have.property("userId");
    pm.expect(body.title).to.be.a("string").and.not.empty;
});`,
            },
            {
              title: 'POST JSON Request Body (/posts)',
              language: 'json',
              code: `{
  "title": "TYBSc IT Sem VI API Test",
  "body": "Validating REST payload creation",
  "userId": 101
}`,
            },
          ],
          expectedOutput: 'All 3 Postman assertions PASS; `POST` returns HTTP `201 Created`; SoapUI LoadTest logs TPS and 0% error rate.',
          vivaQuestions: [
            { q: 'Distinguish HTTP 200, 201, 400, 401, and 500 status codes.', a: '200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 500 Internal Server Error.' },
          ],
        },
      ],
    },
  ],
  cheatSheet: [
    { term: 'Type-1 Hypervisors', category: 'Mod 1', definition: 'Bare-metal: VMware ESXi, Xen / XCP-ng, Microsoft Hyper-V.' },
    { term: 'Xen Dom0 vs DomU', category: 'Mod 1', definition: 'Dom0 = privileged control VM; DomU = isolated unprivileged guest VMs.' },
    { term: 'CloudSim Core Formula', category: 'Mod 1', definition: 'Execution Time = Cloudlet Length (MI) ÷ VM MIPS.' },
    { term: 'Time-Shared vs Space-Shared', category: 'Mod 1', definition: 'Time-Shared slices CPU concurrently; Space-Shared dedicates full PE cores.' },
    { term: 'Makespan', category: 'Mod 1', definition: 'Maximum finish time across all executed Cloudlets.' },
    { term: 'Selenium Evolution', category: 'Mod 2', definition: 'IDE (record/play) → RC (JS proxy) → WebDriver (native W3C protocol).' },
    { term: 'Explicit vs Implicit Wait', category: 'Mod 2', definition: 'Explicit targets one dynamic condition (`WebDriverWait`); Implicit sets global poll timeout.' },
    { term: 'AutoIT Purpose', category: 'Mod 2', definition: 'Handles native Windows OS dialogs (File Open) outside browser DOM.' },
    { term: 'TestNG Lifecycle', category: 'Mod 2', definition: 'BeforeClass → BeforeMethod → @Test → AfterMethod → AfterClass.' },
    { term: 'JMeter Metrics', category: 'Mod 2', definition: 'Samples, Avg Latency (ms), Error %, Throughput (requests/sec).' },
    { term: 'Gherkin Keywords', category: 'Mod 2', definition: 'Feature, Scenario, Given (precondition), When (action), Then (expected result).' },
    { term: 'REST Status Codes', category: 'Mod 2', definition: '200 OK, 201 Created, 400 Bad Req, 401 Unauth, 404 Not Found, 500 Server Err.' },
  ],
  quiz: [
    { id: 'cc-q1', module: 1, question: 'Which of the following is a Type-1 (bare-metal) hypervisor?', options: ['VirtualBox', 'VMware ESXi', 'VMware Player', 'Notepad'], correctIndex: 1, explanation: 'VMware ESXi, Xen, and Hyper-V are Type-1 hypervisors.' },
    { id: 'cc-q2', module: 1, question: 'In Xen virtualization, which domain owns privileged access to physical hardware drivers?', options: ['DomU', 'Dom0', 'Cloudlet', 'Broker'], correctIndex: 1, explanation: 'Dom0 controls guest DomU domains and hardware access.' },
    { id: 'cc-q3', module: 1, question: 'If a Cloudlet of 60,000 MI runs alone on a 1,500 MIPS VM, its execution time is:', options: ['20 s', '30 s', '40 s', '90 s'], correctIndex: 2, explanation: '60,000 ÷ 1,500 = 40 seconds.' },
    { id: 'cc-q4', module: 1, question: 'Which CloudSim entity acts as intermediary between cloud users and Datacenters?', options: ['Pe', 'DatacenterBroker', 'RamProvisioner', 'HarddriveStorage'], correctIndex: 1, explanation: 'DatacenterBroker submits VMs and Cloudlets on behalf of users.' },
    { id: 'cc-q5', module: 1, question: 'In CloudSim, what does `VmSchedulerSpaceShared` do when all PE cores are busy?', options: ['Doubles clock speed', 'Queues or rejects extra VMs until cores free up', 'Deletes old VMs', 'Ignores MIPS'], correctIndex: 1, explanation: 'Space-Shared dedicates full cores exclusively.' },
    { id: 'cc-q6', module: 1, question: 'Which layer sits at the TOP of the CloudSim Layered Architecture?', options: ['Host JVM', 'Core Simulation Engine', 'User Code Layer', 'BIOS'], correctIndex: 2, explanation: 'User Code contains custom scheduling policies and simulation scripts.' },
    { id: 'cc-q7', module: 1, question: 'What is "Makespan" in CloudSim performance analysis?', options: ['RAM size', 'Total elapsed time until the LAST Cloudlet finishes', 'Number of Java classes', 'Host disk speed'], correctIndex: 1, explanation: 'Makespan = max(finishTime) across all tasks.' },
    { id: 'cc-q8', module: 1, question: 'Which Windows PowerShell cmdlet enables Hyper-V?', options: ['Enable-WindowsOptionalFeature -FeatureName Microsoft-Hyper-V', 'Start-Service SSH', 'Format-Disk', 'New-NetIP'], correctIndex: 0, explanation: 'Enables the Hyper-V Windows optional feature cleanly.' },
    { id: 'cc-q9', module: 2, question: 'Which Selenium component automates native Windows OS File Upload dialogs when combined with WebDriver?', options: ['Selenium RC', 'AutoIT', 'JUnit', 'Swagger'], correctIndex: 1, explanation: 'AutoIT compiles `.au3` scripts to `.exe` controlling Windows Explorer dialogs.' },
    { id: 'cc-q10', module: 2, question: 'Which method in Selenium closes the ENTIRE browser and WebDriver process?', options: ['driver.hide()', 'driver.close()', 'driver.quit()', 'driver.pause()'], correctIndex: 2, explanation: '`driver.quit()` ends all windows and releases the driver binary.' },
    { id: 'cc-q11', module: 2, question: 'In TestNG, which annotation runs before EVERY single `@Test` method?', options: ['@BeforeClass', '@BeforeMethod', '@BeforeSuite', '@AfterTest'], correctIndex: 1, explanation: '`@BeforeMethod` executes right before each individual `@Test`.' },
    { id: 'cc-q12', module: 2, question: 'Which JUnit 5 assertion checks that dividing by zero throws `ArithmeticException`?', options: ['assertEquals', 'assertTrue', 'assertThrows', 'assertNull'], correctIndex: 2, explanation: '`assertThrows(ArithmeticException.class, () -> calc.div(10, 0))` verifies exceptions.' },
    { id: 'cc-q13', module: 2, question: 'In Apache JMeter, which element configures virtual user count, ramp-up time, and loop count?', options: ['Summary Report', 'Thread Group', 'HTTP Cookie', 'Listener'], correctIndex: 1, explanation: 'Thread Group defines concurrent simulated load.' },
    { id: 'cc-q14', module: 2, question: 'Which syntax is used to write Cucumber BDD `.feature` files?', options: ['XML', 'Gherkin (Given-When-Then)', 'SQL', 'YAML'], correctIndex: 1, explanation: 'Gherkin expresses human-readable acceptance scenarios.' },
    { id: 'cc-q15', module: 2, question: 'Which unit testing framework specifically targets .NET / C# classes in Lab 20?', options: ['JUnit', 'NUnit', 'PyTest', 'Jest'], correctIndex: 1, explanation: 'NUnit provides `[TestFixture]` and `[Test]` for .NET.' },
    { id: 'cc-q16', module: 2, question: 'Which HTTP status code indicates a resource was successfully created by a REST `POST` request?', options: ['200', '201', '302', '404'], correctIndex: 1, explanation: 'HTTP `201 Created` confirms successful creation of a new resource.' },
  ],
};
