
const developmentQuestions = [
  {
    question: "Which statement best describes the biological significance of embryogenesis in both plants and animals?",
    options: [
      "It establishes the foundations for tissue differentiation, body patterning, and organ formation.",
      "It produces all mature organs before an organism begins to grow.",
      "It ensures that all cells maintain identical functions throughout development.",
      "It eliminates the influence of evolutionary history on body organization."
    ],
    correct: 0,
    explanations: [
      "Embryogenesis establishes the basic organization of a multicellular organism, including developmental axes and the foundations for tissues and organs.",
      "Embryogenesis establishes developmental foundations, but many organs continue to form and mature later.",
      "Cells become specialized during development, allowing genetically similar cells to perform different functions.",
      "Evolutionary history influences the developmental mechanisms and constraints inherited by organisms."
    ],
    category: "Development",
    exam: "Exam 1"
  },
  {
    question: "During early animal cleavage, an embryo increases from two cells to eight cells without substantially increasing its overall size. What best explains this observation?",
    options: [
      "Each cell increases in volume before the next division.",
      "The original cytoplasm is partitioned among progressively smaller blastomeres.",
      "New embryonic tissues replace the original cytoplasm.",
      "The embryo temporarily stops DNA replication."
    ],
    correct: 1,
    explanations: [
      "Early cleavage generally occurs with little or no growth between divisions.",
      "Rapid cleavage partitions the original zygote cytoplasm into increasingly numerous, smaller blastomeres.",
      "Cleavage increases cell number before extensive tissue differentiation occurs.",
      "DNA replication is necessary before successive mitotic divisions."
    ],
    category: "Development",
    exam: "Exam 1"
  },
  {
    question: "A researcher disrupts the establishment of the apical-basal axis in an early plant embryo. Which developmental process would most directly be affected?",
    options: [
      "The establishment of dorsal and ventral surfaces in an animal embryo.",
      "The production of gametes during meiosis.",
      "The organization of shoot and root developmental regions.",
      "The ability of chlorophyll to absorb light."
    ],
    correct: 2,
    explanations: [
      "Dorsal-ventral patterning describes an important animal developmental axis, not the plant apical-basal axis.",
      "Gamete production occurs before fertilization and is not the direct function of embryonic apical-basal polarity.",
      "The apical-basal axis organizes the shoot-to-root direction of the developing plant embryo.",
      "Chlorophyll function is not directly responsible for establishing embryonic polarity."
    ],
    category: "Development",
    exam: "Exam 1"
  },
  {
    question: "Which combination correctly identifies major developmental axes in animals?",
    options: [
      "Apical-basal and radial",
      "Shoot-root and center-periphery",
      "Proximal-distal and root-shoot only",
      "Anterior-posterior, dorsal-ventral, and left-right"
    ],
    correct: 3,
    explanations: [
      "These are important organizational axes in plant development.",
      "These describe plant body organization rather than the principal axes introduced for animals.",
      "Proximal-distal patterning is important in structures such as limbs, but this is not the full set of major embryonic axes.",
      "These three axes establish major spatial directions used to organize the animal body plan."
    ],
    category: "Development",
    exam: "Exam 1"
  },
  {
    question: "Which statement most accurately distinguishes totipotent cells from pluripotent cells in animal development?",
    options: [
      "Totipotent cells can produce embryonic and supporting extraembryonic lineages, while pluripotent cells can produce the major embryonic cell lineages.",
      "Pluripotent cells can independently produce an entire organism, while totipotent cells can only produce neurons.",
      "Both cell types are restricted to producing one specialized tissue.",
      "Totipotency describes a cell's ability to divide rapidly, regardless of which tissues it can produce."
    ],
    correct: 0,
    explanations: [
      "Totipotency includes the potential to generate embryonic and necessary extraembryonic lineages, whereas pluripotency encompasses the major embryonic lineages but not the complete supporting system.",
      "This reverses the relative developmental potential of the two cell types.",
      "Both have broader developmental potential than cells restricted to a single specialized lineage.",
      "Potency describes developmental potential, not simply the rate of cell division."
    ],
    category: "Development",
    exam: "Exam 1"
  },
  {
    question: "In early flowering plant embryogenesis, what is the primary developmental contribution of the apical cell following the first asymmetric division?",
    options: [
      "It forms the suspensor, which primarily supports the embryo.",
      "It contributes to the embryo proper, which establishes the main plant body.",
      "It immediately differentiates into mature xylem and phloem.",
      "It becomes the protective seed coat."
    ],
    correct: 1,
    explanations: [
      "The basal cell lineage generally contributes to the suspensor.",
      "The apical cell lineage forms most of the embryo proper, including the foundations of the shoot and root systems.",
      "Mature vascular tissues develop through subsequent differentiation.",
      "The seed coat develops primarily from maternal ovule integuments."
    ],
    category: "Development",
    exam: "Exam 1"
  },
  {
    question: "What is a major function of the suspensor during early plant embryogenesis?",
    options: [
      "It produces the mature leaves of the seedling.",
      "It establishes the animal anterior-posterior axis.",
      "It supports the developing embryo proper and helps supply nutrients and developmental signals.",
      "It permanently replaces the root apical meristem."
    ],
    correct: 2,
    explanations: [
      "Leaves arise from shoot meristem activity rather than the suspensor.",
      "The anterior-posterior axis is an animal developmental axis.",
      "The suspensor supports early embryo development and can contribute to nutrient and signaling interactions before it degenerates.",
      "The suspensor is generally temporary and does not replace the root meristem."
    ],
    category: "Development",
    exam: "Exam 1"
  },
  {
    question: "Why do plants generally retain greater developmental plasticity after embryogenesis than many animals?",
    options: [
      "Plant cells do not undergo differentiation.",
      "Plants do not establish developmental axes during embryogenesis.",
      "All mature plant cells continuously divide at the same rate.",
      "Plant meristems maintain populations of cells capable of generating new tissues and organs throughout growth."
    ],
    correct: 3,
    explanations: [
      "Plants develop numerous specialized cell types, including vascular, epidermal, and photosynthetic tissues.",
      "Plant embryogenesis establishes apical-basal and radial organization.",
      "Many mature plant cells are differentiated and do not continuously divide.",
      "Persistent meristems support indeterminate growth and repeated organ production, contributing to plant developmental plasticity."
    ],
    category: "Development",
    exam: "Exam 1"
  },
  {
    question: "A mutation alters an early developmental process and changes the arrangement of several organs. Why might this mutation have widespread effects?",
    options: [
      "Early developmental processes establish organizational foundations used by multiple later-forming tissues.",
      "Every developmental mutation necessarily changes the DNA sequence of all other genes.",
      "Organ positioning is independent of embryonic patterning.",
      "Developmental mutations can only influence the tissue in which they first occur."
    ],
    correct: 0,
    explanations: [
      "Changes to early axes or regulatory processes can influence many downstream developmental events, producing widespread effects.",
      "A mutation can alter developmental regulation without changing the DNA sequences of other genes.",
      "Early embryonic patterning helps establish where organs can form.",
      "Early developmental changes can affect multiple tissues through signaling and downstream regulatory interactions."
    ],
    category: "Development",
    exam: "Exam 1"
  },
  {
    question: "Plants and animals evolved different developmental strategies, yet both establish axes and differentiate cells during embryogenesis. What does this comparison best illustrate?",
    options: [
      "Plant and animal embryos use identical genes and signaling pathways for every developmental process.",
      "Different evolutionary lineages can share broad developmental requirements while using distinct mechanisms to meet them.",
      "Embryogenesis occurs only in organisms with internal organs.",
      "Evolutionary history has no influence on developmental organization."
    ],
    correct: 1,
    explanations: [
      "Plants and animals share broad developmental principles, but their specific signaling systems and developmental mechanisms can differ substantially.",
      "Both lineages must organize multicellular development, but their evolutionary histories have shaped different mechanisms and growth strategies.",
      "Plants undergo embryogenesis despite lacking animal-style internal organ systems.",
      "Evolutionary history influences developmental pathways, constraints, and the range of possible morphological outcomes."
    ],
    category: "Development",
    exam: "Exam 1"
  },
    {
    question: "Two embryonic cells contain identical genomes but develop into different tissue types. Which mechanism best explains this difference?",
    options: [
      "Each cell permanently loses genes that are unnecessary for its specialized function.",
      "Cells selectively activate different sets of genes in response to developmental signals.",
      "The DNA sequence changes automatically whenever a cell differentiates.",
      "All embryonic cells express identical proteins but organize them differently."
    ],
    correct: 1,
    explanations: [
      "Most differentiated cells retain essentially the same genome. Specialization generally results from changes in gene expression rather than the physical loss of genes.",
      "Developmental signals activate or repress specific genes, producing different patterns of protein expression and ultimately different cellular identities.",
      "Differentiation generally occurs through regulation of existing genes rather than automatic changes to DNA sequences.",
      "Different cell types often produce distinct combinations and quantities of proteins because they express different sets of genes."
    ],
    category: "Development",
    exam: "Exam 1"
  },
  {
    question: "A group of embryonic cells is exposed to a morphogen gradient. Cells nearest the signaling source develop into one tissue type, while cells farther away develop into another. What best explains this pattern?",
    options: [
      "Cells interpret different morphogen concentrations and activate distinct developmental gene programs.",
      "Morphogens permanently alter the DNA sequence of cells closest to their source.",
      "Cells farther from the source stop responding to all developmental signals.",
      "All cells respond identically to morphogens regardless of concentration."
    ],
    correct: 0,
    explanations: [
      "Morphogen concentration can provide positional information. Different concentrations activate distinct signaling and gene regulatory responses that influence cell fate.",
      "Morphogens typically influence gene expression through signaling pathways rather than directly changing DNA sequences.",
      "Cells farther from a signaling source may experience lower morphogen concentrations but can still respond to other developmental signals.",
      "Morphogen responses are often concentration dependent, allowing cells to adopt different identities along a gradient."
    ],
    category: "Development",
    exam: "Exam 1"
  },
  {
    question: "A developmental gene is activated only when Morphogen A and Morphogen B both exceed specific concentration thresholds. Which combination would activate the gene?",
    options: [
      "High Morphogen A and low Morphogen B",
      "Low Morphogen A and high Morphogen B",
      "Low concentrations of both morphogens",
      "High concentrations of both morphogens"
    ],
    correct: 3,
    explanations: [
      "Although Morphogen A exceeds its threshold, Morphogen B does not. Both conditions must be satisfied for activation.",
      "Morphogen B exceeds its threshold, but Morphogen A does not. The gene remains inactive.",
      "Neither morphogen reaches the concentration required for gene activation.",
      "Both morphogens exceed their required thresholds, satisfying the regulatory conditions necessary for gene expression."
    ],
    category: "Development",
    exam: "Exam 1"
  },
  {
    question: "In the French Flag Model of developmental patterning, what determines whether a cell develops into one of three distinct cell types?",
    options: [
      "The number of chromosomes present in each cell",
      "The order in which cells complete mitosis",
      "The concentration of a morphogen relative to specific response thresholds",
      "The total number of cells in the developing embryo"
    ],
    correct: 2,
    explanations: [
      "Chromosome number does not explain how genetically similar cells adopt different identities along a morphogen gradient.",
      "Cell division timing can influence development, but the French Flag Model specifically illustrates concentration-dependent positional information.",
      "Cells interpret morphogen concentrations relative to thresholds, producing distinct gene expression patterns and developmental identities.",
      "Embryo size and cell number may influence development, but the French Flag Model focuses on spatial differences in morphogen concentration."
    ],
    category: "Development",
    exam: "Exam 1"
  },
  {
    question: "A mutation prevents embryonic cells from producing functional receptors for a particular morphogen. What is the most likely developmental consequence?",
    options: [
      "Cells may fail to activate the gene expression programs normally triggered by that morphogen.",
      "The morphogen will automatically enter the nucleus and directly replace the missing receptor.",
      "All cells will develop normally because morphogen receptors are unnecessary for signaling.",
      "The mutation will necessarily eliminate every developmental signaling pathway in the embryo."
    ],
    correct: 0,
    explanations: [
      "Without functional receptors, cells may be unable to detect or transduce the morphogen signal, disrupting downstream gene expression and cell fate decisions.",
      "Morphogens generally require specific molecular mechanisms for signal recognition and transduction. A missing receptor is not automatically bypassed.",
      "Receptors are essential components of many developmental signaling pathways and allow cells to respond to extracellular signals.",
      "A mutation affecting one receptor may disrupt its associated pathway without eliminating every other signaling system."
    ],
    category: "Development",
    exam: "Exam 1"
  },
  {
    question: "Which statement best describes a major difference between morphogen gradient formation in plants and animals?",
    options: [
      "Plants rely exclusively on diffusion, while animals rely exclusively on active transport.",
      "Plants commonly establish auxin gradients through directional transport, while many animal morphogens spread through extracellular tissues.",
      "Animal cells cannot respond to concentration gradients.",
      "Plants do not use chemical signaling molecules to regulate development."
    ],
    correct: 1,
    explanations: [
      "Plant auxin gradients frequently depend on directional transport, while animal morphogen distribution can involve diffusion and additional transport mechanisms.",
      "Polar auxin transport helps establish spatial hormone distributions in plants, whereas many animal morphogens are secreted signaling molecules that move through extracellular environments.",
      "Animal cells frequently interpret morphogen gradients to determine positional identity and developmental fate.",
      "Plants use hormones, peptides, and other signaling molecules to coordinate cell differentiation and organ formation."
    ],
    category: "Development",
    exam: "Exam 1"
  },
  {
    question: "A mutation disrupts the localization of PIN auxin transport proteins in a developing plant embryo. Which outcome is most likely?",
    options: [
      "The embryo will lose its ability to replicate DNA.",
      "The plant will immediately begin producing animal-type germ layers.",
      "All plant cells will become insensitive to every hormone.",
      "Directional auxin transport may be disrupted, altering developmental patterning."
    ],
    correct: 3,
    explanations: [
      "PIN proteins primarily regulate auxin transport rather than directly controlling DNA replication.",
      "Plant embryogenesis does not produce animal-type germ layers, and altered auxin transport does not change the organism's evolutionary identity.",
      "PIN disruption affects auxin distribution but does not necessarily eliminate responses to other plant hormones.",
      "PIN proteins are auxin efflux carriers whose localization influences directional auxin movement. Disrupting their distribution can alter auxin gradients and developmental patterning."
    ],
    category: "Development",
    exam: "Exam 1"
  },
  {
    question: "During vertebrate neural tube development, a population of cells experiences relatively high Sonic Hedgehog (Shh) signaling and low BMP signaling. Which developmental outcome is most consistent with this signaling environment?",
    options: [
      "The cells are most likely to develop dorsal neural identities.",
      "The cells will lose their ability to undergo differentiation.",
      "The cells are more likely to adopt ventral neural identities.",
      "The cells will automatically differentiate into skeletal muscle."
    ],
    correct: 2,
    explanations: [
      "Dorsal neural identities are generally associated with BMP signaling rather than dominant Shh signaling.",
      "Developmental signaling helps regulate differentiation rather than necessarily preventing it.",
      "Shh signaling is a major contributor to ventral neural tube patterning, while BMP signaling contributes to dorsal patterning.",
      "Skeletal muscle differentiation depends on additional developmental pathways and is not the expected direct outcome of this neural tube signaling environment."
    ],
    category: "Development",
    exam: "Exam 1"
  },
  {
    question: "A researcher experimentally increases the concentration of a morphogen in a developing tissue while leaving the response thresholds unchanged. What is a plausible consequence?",
    options: [
      "The morphogen will no longer influence cell differentiation.",
      "The spatial boundaries between cell fate domains may shift.",
      "Every cell will necessarily adopt the same identity.",
      "The tissue will immediately stop expressing transcription factors."
    ],
    correct: 1,
    explanations: [
      "Changing morphogen concentration can alter developmental signaling rather than eliminate its influence.",
      "Increasing morphogen concentration may cause additional cells to exceed specific signaling thresholds, shifting the boundaries between developmental domains.",
      "Different cell identities may still arise because morphogen concentrations and cellular responses can vary spatially.",
      "Morphogen signaling frequently regulates transcription factor activity, and increasing its concentration does not necessarily eliminate transcription factor expression."
    ],
    category: "Development",
    exam: "Exam 1"
  },
  {
    question: "Why are transcription factors essential for translating morphogen gradients into organized developmental patterns?",
    options: [
      "They interpret signaling inputs by activating or repressing genes involved in cell identity and differentiation.",
      "They physically transport every morphogen between neighboring cells.",
      "They permanently change the nucleotide sequences of developmental genes.",
      "They replace the need for cell signaling receptors during embryogenesis."
    ],
    correct: 0,
    explanations: [
      "Transcription factors integrate developmental signaling information and regulate gene expression, helping establish distinct cellular identities and spatial developmental domains.",
      "Morphogen transport involves mechanisms such as diffusion, secretion, and specialized transport proteins rather than transcription factors alone.",
      "Transcription factors regulate gene expression primarily through interactions with DNA and associated regulatory machinery, not by permanently rewriting nucleotide sequences.",
      "Transcription factors commonly act downstream of signaling pathways and do not generally replace the receptors required to detect extracellular signals."
    ],
    category: "Development",
    exam: "Exam 1"
  },
    {
    question: "Two populations of an animal species possess the same developmental genes but develop different body proportions. Which mechanism could explain this difference?",
    options: [
      "The populations must possess completely different genomes.",
      "Differences in the timing, location, or level of developmental gene expression can alter growth patterns.",
      "Developmental genes cannot influence body proportions after fertilization.",
      "Differences in body proportions must result exclusively from environmental conditions."
    ],
    correct: 1,
    explanations: [
      "Populations of the same species share most of their genetic information, and morphological differences do not require completely different genomes.",
      "Changes in when, where, and how strongly developmental genes are expressed can alter tissue growth and produce morphological variation.",
      "Developmental genes influence cell proliferation, differentiation, and tissue growth throughout multiple stages of development.",
      "Environmental conditions can influence development, but inherited differences in gene regulation can also contribute to body proportion variation."
    ],
    category: "Development",
    exam: "Exam 1"
  },
  {
    question: "A transcription factor normally activates genes responsible for establishing a particular tissue identity. What is the most likely consequence if the transcription factor loses its ability to bind its target DNA sequences?",
    options: [
      "The tissue will automatically develop normally because transcription factors are unnecessary after fertilization.",
      "The transcription factor will permanently rewrite the DNA sequences of its target genes.",
      "The affected cells will necessarily become totipotent.",
      "The normal expression of downstream developmental genes may be disrupted."
    ],
    correct: 3,
    explanations: [
      "Transcription factors regulate gene expression during development, and their loss can disrupt tissue differentiation.",
      "Transcription factors influence transcriptional regulation rather than directly rewriting DNA sequences.",
      "Loss of transcription factor function does not necessarily restore broad developmental potential.",
      "Failure to bind regulatory DNA regions can prevent appropriate activation or repression of downstream genes, altering developmental outcomes."
    ],
    category: "Development",
    exam: "Exam 1"
  },
  {
    question: "In a gene regulatory network, Gene A activates Gene B, and Gene B activates Gene C. What is a likely consequence of a mutation that prevents Gene A from being expressed?",
    options: [
      "Expression of Gene B and Gene C may decrease because their upstream regulatory input has been disrupted.",
      "Gene C will necessarily become permanently activated.",
      "Gene B will automatically replace the function of Gene A.",
      "All genes in the organism will stop being expressed."
    ],
    correct: 0,
    explanations: [
      "Disrupting an upstream regulator can affect multiple downstream genes, illustrating how gene regulatory networks coordinate developmental processes.",
      "Gene C depends indirectly on Gene A through Gene B in this simplified network, so loss of Gene A would not necessarily activate Gene C.",
      "Genes within a regulatory network have distinct roles, and downstream genes do not automatically compensate for missing upstream regulators.",
      "A mutation affecting one regulatory pathway may alter a subset of genes without eliminating all gene expression."
    ],
    category: "Development",
    exam: "Exam 1"
  },
  {
    question: "Why can feedback loops within gene regulatory networks contribute to developmental stability?",
    options: [
      "They prevent cells from responding to environmental or developmental signals.",
      "They eliminate the need for transcription factors.",
      "They can reinforce or regulate gene expression patterns, helping maintain established cell identities.",
      "They ensure that developmental gene expression never changes."
    ],
    correct: 2,
    explanations: [
      "Feedback regulation can stabilize developmental responses while still allowing cells to respond to appropriate signals.",
      "Feedback loops commonly involve transcription factors and other regulatory molecules rather than replacing them.",
      "Feedback interactions can stabilize gene expression states and help maintain consistent developmental identities despite fluctuations in signaling.",
      "Developmental gene expression remains dynamic, and feedback loops can either stabilize or modify regulatory activity."
    ],
    category: "Development",
    exam: "Exam 1"
  },
  {
    question: "During vertebrate limb development, Sonic Hedgehog (Shh) signaling is disrupted in the posterior limb bud. Which developmental process would most directly be affected?",
    options: [
      "The production of chlorophyll in developing limb tissues",
      "Anterior-posterior patterning and digit identity",
      "The formation of the plant root apical meristem",
      "The initiation of meiosis in all embryonic cells"
    ],
    correct: 1,
    explanations: [
      "Chlorophyll is associated with photosynthetic organisms and is not involved in vertebrate limb development.",
      "Shh signaling from the posterior limb bud contributes to anterior-posterior patterning and influences digit identities.",
      "Root apical meristems are plant developmental structures and are unrelated to vertebrate limb patterning.",
      "Shh signaling contributes to developmental patterning rather than initiating meiosis throughout the embryo."
    ],
    category: "Development",
    exam: "Exam 1"
  },
  {
    question: "A researcher observes that interdigital tissue disappears during mouse limb development but persists in the developing limbs of some other vertebrates. Which mechanism could explain this difference?",
    options: [
      "All vertebrates lack the genes required for programmed cell death.",
      "Interdigital tissue persistence must result from the complete absence of limb patterning.",
      "The number of chromosomes directly determines whether interdigital cells undergo apoptosis.",
      "Differences in developmental signaling can alter the balance between interdigital cell survival and apoptosis."
    ],
    correct: 3,
    explanations: [
      "Vertebrates possess conserved molecular machinery for programmed cell death, although its regulation varies among tissues and species.",
      "Limb patterning can occur even when interdigital tissue persists, as observed in different vertebrate limb morphologies.",
      "Chromosome number alone does not determine the spatial regulation of interdigital apoptosis.",
      "Variation in signaling pathways, including BMP, FGF, and their regulators, can influence interdigital cell survival and contribute to morphological differences."
    ],
    category: "Development",
    exam: "Exam 1"
  },
  {
    question: "Two closely related vertebrate species have similar early limb buds but substantially different adult limb shapes. What does this observation suggest about developmental evolution?",
    options: [
      "Changes in later developmental processes can produce morphological differences even when early structures are similar.",
      "Similar early embryonic structures guarantee identical adult anatomy.",
      "The species must have evolved their limbs independently from unrelated ancestral structures.",
      "Developmental mechanisms cannot contribute to evolutionary differences in morphology."
    ],
    correct: 0,
    explanations: [
      "Evolutionary changes in growth, patterning, and tissue differentiation can alter adult morphology even when early developmental structures are broadly similar.",
      "Similar embryonic structures can undergo different developmental trajectories and produce distinct adult morphologies.",
      "Differences between homologous limbs do not require independent evolutionary origins.",
      "Changes in developmental regulation are an important mechanism contributing to evolutionary morphological diversity."
    ],
    category: "Development",
    exam: "Exam 1"
  },
  {
    question: "Which statement best describes a developmental constraint in an evolutionary context?",
    options: [
      "A mechanism that prevents natural selection from acting on any trait",
      "A requirement that all species maintain identical adult body plans",
      "A feature of developmental systems that influences which phenotypic variations can arise and persist",
      "A process that guarantees every developmental mutation will be harmful"
    ],
    correct: 2,
    explanations: [
      "Developmental constraints influence the production and organization of variation but do not prevent natural selection.",
      "Different evolutionary lineages can evolve distinct body plans while remaining influenced by developmental constraints.",
      "Developmental mechanisms can limit, bias, or channel phenotypic variation, influencing the morphological possibilities available during evolution.",
      "Developmental changes may be harmful, neutral, or beneficial depending on their effects and biological context."
    ],
    category: "Development",
    exam: "Exam 1"
  },
  {
    question: "A duplicated developmental regulatory gene evolves a new expression pattern while the original gene retains its ancestral function. What evolutionary consequence is possible?",
    options: [
      "The duplication necessarily prevents further evolutionary change.",
      "The duplicated gene may contribute to a new developmental function or morphological variation.",
      "Both gene copies must immediately become nonfunctional.",
      "The organism must lose the developmental structures controlled by the original gene."
    ],
    correct: 1,
    explanations: [
      "Gene duplication can create opportunities for evolutionary change by allowing gene copies to diverge in regulation or function.",
      "A duplicated gene can acquire new regulatory patterns or functions while another copy retains an ancestral role, potentially contributing to evolutionary novelty.",
      "Duplicated genes may be retained, diverge, or become nonfunctional, but loss of function is not inevitable.",
      "Retention of the original gene can preserve ancestral developmental functions while the duplicate evolves."
    ],
    category: "Development",
    exam: "Exam 1"
  },
  {
    question: "Plants and animals use different developmental signaling molecules but both rely on transcription factors and gene regulatory networks. What is the strongest conclusion supported by this comparison?",
    options: [
      "Plant and animal developmental pathways must have identical molecular components.",
      "Transcription factors function only during animal embryogenesis.",
      "Evolutionary differences eliminate the possibility of shared developmental principles.",
      "Different lineages can use distinct signaling systems while sharing broad principles of gene regulation and cell fate determination."
    ],
    correct: 3,
    explanations: [
      "Plants and animals share broad developmental principles, but many specific signaling molecules and pathways differ.",
      "Transcription factors regulate development in both plants and animals.",
      "Evolutionary divergence can produce distinct developmental mechanisms while preserving common organizational principles.",
      "Both plants and animals use regulatory networks to translate developmental information into spatial patterns of gene expression and cell differentiation."
    ],
    category: "Development",
    exam: "Exam 1"
  },
    {
    question: "A researcher experimentally disrupts the first asymmetric division of a flowering plant zygote, producing two daughter cells with similar developmental identities. Which outcome is most likely?",
    options: [
      "The embryo will automatically produce two complete root systems.",
      "The embryo will develop normally because early cell polarity does not influence cell fate.",
      "The distinction between the embryo proper and suspensor lineages may be disrupted.",
      "The developing embryo will immediately produce mature vascular tissues."
    ],
    correct: 2,
    explanations: [
      "Producing two similar daughter cells does not necessarily generate two complete root systems. Root formation requires subsequent patterning and differentiation.",
      "Early asymmetric division contributes to establishing distinct developmental lineages and embryonic organization.",
      "The first asymmetric division helps establish apical and basal cell identities, which normally contribute to the embryo proper and suspensor, respectively.",
      "Mature vascular tissues arise through later developmental processes rather than immediately following the first embryonic division."
    ],
    category: "Development",
    exam: "Exam 1"
  },
  {
    question: "A researcher exposes a group of genetically identical embryonic cells to different concentrations of the same morphogen. The cells subsequently express different developmental genes. Which interpretation is best supported?",
    options: [
      "Morphogen concentration can influence cell fate by regulating gene expression.",
      "Each cell must have acquired a different DNA sequence.",
      "Morphogens determine cell fate exclusively by changing chromosome number.",
      "The cells must have originated from different species."
    ],
    correct: 0,
    explanations: [
      "Cells can interpret different morphogen concentrations through signaling pathways that activate distinct gene regulatory programs.",
      "Different patterns of gene expression do not require changes in the underlying DNA sequence.",
      "Morphogen signaling generally influences gene regulation rather than directly altering chromosome number.",
      "Genetically identical cells can develop different identities through differential gene expression."
    ],
    category: "Development",
    exam: "Exam 1"
  },
  {
    question: "An experimental treatment causes a morphogen to spread farther from its source in an embryonic tissue without changing the response thresholds of surrounding cells. What developmental change would be most likely?",
    options: [
      "All cells would permanently lose their ability to differentiate.",
      "The morphogen would no longer influence transcription factors.",
      "The tissue would necessarily develop fewer cells.",
      "The boundaries between cell fate domains could shift as more distant cells reach signaling thresholds."
    ],
    correct: 3,
    explanations: [
      "Changes in morphogen distribution can alter developmental patterning without eliminating the ability of cells to differentiate.",
      "Morphogens can continue influencing transcription factors through downstream signaling pathways even when their distribution changes.",
      "A change in morphogen distribution does not necessarily reduce cell number.",
      "A broader morphogen distribution may cause additional cells to exceed specific concentration thresholds, changing the spatial arrangement of cell identities."
    ],
    category: "Development",
    exam: "Exam 1"
  },
  {
    question: "A developing neural tube is exposed to an experimental inhibitor that reduces Sonic Hedgehog (Shh) signaling. Which outcome would be most consistent with this treatment?",
    options: [
      "Increased formation of all ventral neural identities",
      "Reduced specification of neural identities that require high Shh signaling",
      "Immediate conversion of neural cells into plant meristem cells",
      "Complete elimination of all developmental signaling pathways"
    ],
    correct: 1,
    explanations: [
      "High Shh signaling contributes to the specification of several ventral neural identities, so reducing the signal would not generally increase their formation.",
      "Some ventral neural identities require relatively high Shh signaling. Reducing the signal can disrupt their specification.",
      "Changes in Shh signaling do not convert animal cells into plant developmental lineages.",
      "Inhibiting one signaling pathway does not necessarily eliminate other pathways involved in neural development."
    ],
    category: "Development",
    exam: "Exam 1"
  },
  {
    question: "A mutation prevents PIN auxin efflux carriers from becoming asymmetrically localized in developing plant tissues. Which result would best support the hypothesis that PIN localization contributes to developmental patterning?",
    options: [
      "The plant develops normally because auxin distribution is independent of transport proteins.",
      "The mutation causes all plant cells to lose their chromosomes.",
      "Auxin distribution becomes altered and the positions of developing organs change.",
      "The plant begins expressing animal-specific limb patterning genes."
    ],
    correct: 2,
    explanations: [
      "Directional auxin transport depends in part on the localization and activity of PIN transport proteins.",
      "PIN localization regulates auxin movement rather than chromosome maintenance.",
      "Disrupting PIN localization can alter auxin gradients, which may change positional information and organ development.",
      "Changes in auxin transport do not cause plants to acquire animal-specific developmental programs."
    ],
    category: "Development",
    exam: "Exam 1"
  },
  {
    question: "A researcher identifies a mutation that prevents a developmental transcription factor from binding DNA. The affected cells receive normal extracellular signals but fail to differentiate appropriately. What is the most likely explanation?",
    options: [
      "The signaling pathway reaches the cell, but the downstream gene regulatory response is disrupted.",
      "The mutation must have prevented fertilization.",
      "The transcription factor normally functions only as an extracellular signaling molecule.",
      "Normal receptor activation guarantees normal differentiation regardless of downstream regulation."
    ],
    correct: 0,
    explanations: [
      "Developmental signaling often requires transcription factors to activate or repress target genes. Disrupting DNA binding can prevent appropriate downstream responses despite normal extracellular signaling.",
      "A mutation affecting a transcription factor can alter differentiation after fertilization without preventing fertilization itself.",
      "Transcription factors primarily regulate gene expression rather than functioning as extracellular signaling molecules.",
      "Receptor activation alone does not guarantee normal differentiation if downstream regulatory components are disrupted."
    ],
    category: "Development",
    exam: "Exam 1"
  },
  {
    question: "A developing vertebrate limb shows reduced apoptosis between its forming digits. If other aspects of limb development remain relatively normal, which adult phenotype is most plausible?",
    options: [
      "A complete absence of skeletal elements",
      "Conversion of the limb into a plant shoot",
      "Loss of all anterior-posterior limb patterning",
      "Persistence of tissue connecting adjacent digits"
    ],
    correct: 3,
    explanations: [
      "Reduced interdigital apoptosis does not necessarily prevent skeletal elements from forming.",
      "Changes in interdigital cell death do not alter the organism's fundamental developmental lineage.",
      "Anterior-posterior patterning and interdigital apoptosis are related developmental processes but are not identical.",
      "Reduced programmed cell death can allow interdigital tissue to persist, contributing to webbing or fusion between digits."
    ],
    category: "Development",
    exam: "Exam 1"
  },
  {
    question: "A researcher compares limb development in two vertebrate species. Both express the same major signaling genes, but one species maintains interdigital tissue while the other removes it. Which hypothesis best explains this difference?",
    options: [
      "The species must have completely unrelated limb developmental pathways.",
      "Differences in the timing or spatial regulation of conserved signaling pathways alter interdigital cell survival.",
      "Interdigital tissue persistence can only result from changes in chromosome number.",
      "The species must lack a common evolutionary ancestor."
    ],
    correct: 1,
    explanations: [
      "Related vertebrates often share conserved developmental pathways even when their adult morphologies differ.",
      "Changes in when and where conserved signaling pathways operate can alter apoptosis and tissue survival, producing different limb morphologies.",
      "Chromosome number alone does not explain spatial differences in interdigital cell survival.",
      "Different developmental outcomes do not imply that the species lack common ancestry."
    ],
    category: "Development",
    exam: "Exam 1"
  },
  {
    question: "In a simplified gene regulatory network, Gene A activates Gene B, and Gene B represses Gene C. A mutation eliminates Gene B expression while Gene A remains active. What is the most likely effect on Gene C?",
    options: [
      "Gene C will necessarily be deleted from the genome.",
      "Gene C will become permanently incapable of transcription.",
      "Gene C expression may increase because repression by Gene B has been removed.",
      "Gene C will automatically activate Gene A."
    ],
    correct: 2,
    explanations: [
      "Loss of a regulatory gene's expression does not necessarily remove another gene from the genome.",
      "Removing a repressor may permit greater transcription rather than preventing it.",
      "If Gene B normally represses Gene C, loss of Gene B can release that repression and increase Gene C expression.",
      "The described network does not establish a regulatory connection from Gene C to Gene A."
    ],
    category: "Development",
    exam: "Exam 1"
  },
  {
    question: "An experiment reduces the strength of a positive feedback loop that normally maintains a differentiated cell identity. What outcome would most strongly support the role of this feedback loop in developmental stability?",
    options: [
      "Cells become more variable in their expression of identity-associated genes.",
      "All cells immediately acquire identical developmental identities.",
      "The DNA sequences of all regulatory genes change simultaneously.",
      "Morphogen signaling becomes unnecessary throughout the embryo."
    ],
    correct: 0,
    explanations: [
      "Positive feedback can stabilize gene expression states. Weakening the feedback may make cell identity less stable and increase variation in regulatory activity.",
      "Reducing feedback does not necessarily cause all cells to adopt the same identity.",
      "Changes in regulatory feedback do not require simultaneous changes in DNA sequences.",
      "Feedback loops interact with developmental signaling rather than eliminating the need for it."
    ],
    category: "Development",
    exam: "Exam 1"
  },
  {
    question: "A researcher experimentally activates a developmental transcription factor in a region where it is not normally expressed. The cells begin expressing genes associated with a different tissue identity. What does this result suggest?",
    options: [
      "Cell fate is determined exclusively by chromosome number.",
      "Developmental transcription factors cannot influence differentiated tissues.",
      "The experimental cells must have undergone fertilization again.",
      "The spatial expression of transcription factors can influence developmental identity."
    ],
    correct: 3,
    explanations: [
      "Cell identity depends strongly on gene regulatory activity rather than chromosome number alone.",
      "Transcription factors can influence cell identity by regulating developmental gene expression programs.",
      "Changes in transcription factor activity do not require a new fertilization event.",
      "Ectopic expression of a developmental transcription factor can activate alternative gene regulatory programs and alter cell fate."
    ],
    category: "Development",
    exam: "Exam 1"
  },
  {
    question: "A duplicated developmental gene acquires a new expression domain in a vertebrate embryo, while the original copy retains its ancestral expression pattern. Which evolutionary interpretation is most appropriate?",
    options: [
      "Gene duplication always produces harmful developmental effects.",
      "Regulatory divergence following gene duplication may contribute to evolutionary changes in morphology.",
      "The original gene must become nonfunctional for the duplicate to influence development.",
      "The new expression domain proves that the species has no common ancestry with other vertebrates."
    ],
    correct: 1,
    explanations: [
      "Gene duplication can have neutral, harmful, or beneficial consequences depending on how duplicated copies evolve.",
      "Duplicated genes may acquire new expression patterns or functions while ancestral functions are retained, creating opportunities for morphological evolution.",
      "A duplicated gene can diverge while the original copy continues performing its ancestral function.",
      "Differences in gene regulation are compatible with shared ancestry and evolutionary divergence."
    ],
    category: "Development",
    exam: "Exam 1"
  },
  {
    question: "A mutation alters a regulatory element controlling a developmental gene but leaves the protein-coding sequence unchanged. The organism develops an altered body structure. What does this demonstrate?",
    options: [
      "Morphological evolution requires changes to protein-coding sequences.",
      "Regulatory DNA has no influence on developmental gene expression.",
      "Changes in gene regulation can alter morphology without changing the encoded protein.",
      "Developmental traits cannot be influenced by noncoding DNA."
    ],
    correct: 2,
    explanations: [
      "Morphological changes can arise through regulatory mutations even when protein-coding sequences remain unchanged.",
      "Regulatory DNA influences when, where, and how strongly genes are expressed.",
      "Mutations in regulatory elements can alter spatial or temporal gene expression, changing developmental outcomes without modifying protein sequence.",
      "Noncoding regulatory regions can have major effects on developmental processes and phenotypic variation."
    ],
    category: "Development",
    exam: "Exam 1"
  },
  {
    question: "Two plant embryos have identical genomes, but one develops under conditions that alter auxin transport. The embryos subsequently show differences in root patterning. Which conclusion is best supported?",
    options: [
      "Developmental outcomes can be influenced by changes in signaling and positional information without changes in DNA sequence.",
      "Root development is entirely independent of hormonal signaling.",
      "Identical genomes always produce identical developmental outcomes.",
      "Auxin functions only during photosynthesis."
    ],
    correct: 0,
    explanations: [
      "Changes in auxin distribution can alter developmental signaling and root patterning even when the underlying genomes are identical.",
      "Auxin is a major regulator of plant growth and developmental patterning, including root development.",
      "Genetically identical organisms can exhibit developmental differences when signaling or environmental conditions vary.",
      "Auxin regulates multiple developmental processes and is not restricted to photosynthesis."
    ],
    category: "Development",
    exam: "Exam 1"
  },
  {
    question: "A researcher discovers that a developmental mutation produces a viable new morphology in one evolutionary lineage but causes severe developmental disruption in another. Which explanation best accounts for this difference?",
    options: [
      "The mutation must have identical effects in every genetic and developmental background.",
      "Developmental constraints are unrelated to evolutionary history.",
      "Natural selection prevents developmental mutations from producing new morphologies.",
      "The effects of developmental changes depend on the regulatory networks, developmental context, and evolutionary history of the organism."
    ],
    correct: 3,
    explanations: [
      "The consequences of mutations can vary among organisms because developmental systems and genetic backgrounds differ.",
      "Developmental constraints are shaped by inherited developmental mechanisms and evolutionary history.",
      "Developmental mutations can produce variation that may subsequently be influenced by natural selection.",
      "Different regulatory networks and developmental contexts can produce different outcomes from similar changes, illustrating the interaction between development and evolutionary history."
    ],
    category: "Development",
    exam: "Exam 1"
  }
];